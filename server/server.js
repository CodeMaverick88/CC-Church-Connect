const express = require("express")
const cors = require("cors")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const crypto = require("crypto")
const prisma = require("./prisma")
const nodemailer = require("nodemailer")

require("dotenv").config()

const app = express()

app.use(cors())
app.use(express.json())

const JWT_SECRET =
  process.env.JWT_SECRET || "cc-church-connect-development-secret"

/* =========================
   EMAIL TRANSPORTER
========================= */

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
})

/* =========================
   ROOT
========================= */

app.get("/", (req, res) => {
  res.json({ message: "CC Church Connect server is running!" })
})

/* =========================
   AUTHENTICATION
========================= */

/* REGISTER */

app.post("/api/auth/register", async (req, res) => {
  try {
    const { name, email, password, phone } = req.body

    if (!name || !email || !password) {
      return res.status(400).json({
        error: "Name, email and password are required",
      })
    }

    const normalizedEmail = email.trim().toLowerCase()

    if (password.length < 8) {
      return res.status(400).json({
        error: "Password must be at least 8 characters",
      })
    }

    const existingUser = await prisma.user.findUnique({
      where: {
        email: normalizedEmail,
      },
    })

    if (existingUser) {
      return res.status(409).json({
        error: "An account with this email already exists",
      })
    }

    const passwordHash = await bcrypt.hash(password, 12)

    const verificationCode = crypto
      .randomInt(100000, 999999)
      .toString()

    const verificationCodeHash = await bcrypt.hash(
      verificationCode,
      10
    )

    const verificationExpires = new Date(
      Date.now() + 10 * 60 * 1000
    )

    const user = await prisma.user.create({
      data: {
        name: name.trim(),
        email: normalizedEmail,
        phone: phone || null,
        passwordHash,
        authProvider: "email",
        emailVerified: false,
        verificationCodeHash,
        verificationExpires,
      },
    })

    /* =========================
       SEND VERIFICATION EMAIL
    ========================= */

    try {
      await transporter.sendMail({
        from: `"CC Church Connect" <${process.env.EMAIL_USER}>`,
        to: user.email,
        subject: "Verify your CC Church Connect account",
        html: `
          <div style="font-family: Arial, sans-serif; background:#f7f9fc; padding:40px;">
            <div style="max-width:600px; margin:auto; background:white; padding:40px; border-radius:16px;">

              <h1 style="color:#0b1b45; margin-bottom:10px;">
                Welcome to CC Church Connect
              </h1>

              <p style="color:#555; font-size:16px;">
                Hi ${user.name},
              </p>

              <p style="color:#555; font-size:16px;">
                Thank you for creating your account. Please use the verification
                code below to verify your email address.
              </p>

              <div style="
                background:#f4c766;
                color:#0b1b45;
                font-size:32px;
                font-weight:bold;
                letter-spacing:8px;
                text-align:center;
                padding:20px;
                border-radius:12px;
                margin:30px 0;
              ">
                ${verificationCode}
              </div>

              <p style="color:#777;">
                This code will expire in <strong>10 minutes</strong>.
              </p>

              <p style="color:#777;">
                If you did not create this account, you can safely ignore this email.
              </p>

              <hr style="border:none; border-top:1px solid #eee; margin:30px 0;" />

              <p style="color:#999; font-size:13px;">
                CC Church Connect
              </p>

            </div>
          </div>
        `,
      })
    } catch (emailError) {
      console.error("Verification email failed:", emailError)

      /* Remove the user if the verification email could not be sent */
      await prisma.user.delete({
        where: {
          id: user.id,
        },
      })

      return res.status(500).json({
        error:
          "Account could not be created because the verification email could not be sent",
      })
    }

    res.status(201).json({
      message:
        "Account created successfully. A verification code has been sent to your email.",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        emailVerified: user.emailVerified,
        onboardingComplete: user.onboardingComplete,
      },
    })
  } catch (error) {
    console.error(error)

    res.status(500).json({
      error: "Failed to create account",
    })
  }
})

/* VERIFY EMAIL */

app.post("/api/auth/verify-email", async (req, res) => {
  try {
    const { email, code } = req.body

    if (!email || !code) {
      return res.status(400).json({
        error: "Email and verification code are required",
      })
    }

    const normalizedEmail = email.trim().toLowerCase()

    const user = await prisma.user.findUnique({
      where: {
        email: normalizedEmail,
      },
    })

    if (!user) {
      return res.status(404).json({
        error: "Account not found",
      })
    }

    if (user.emailVerified) {
      return res.status(400).json({
        error: "Email is already verified",
      })
    }

    if (!user.verificationCodeHash || !user.verificationExpires) {
      return res.status(400).json({
        error: "No active verification code found",
      })
    }

    if (new Date() > user.verificationExpires) {
      return res.status(400).json({
        error: "Verification code has expired",
      })
    }

    const codeMatches = await bcrypt.compare(
      code.toString(),
      user.verificationCodeHash
    )

    if (!codeMatches) {
      return res.status(400).json({
        error: "Invalid verification code",
      })
    }

    const updatedUser = await prisma.user.update({
      where: {
        id: user.id,
      },
      data: {
        emailVerified: true,
        verificationCodeHash: null,
        verificationExpires: null,
      },
    })

    res.json({
      message: "Email verified successfully",
      user: {
        id: updatedUser.id,
        name: updatedUser.name,
        email: updatedUser.email,
        phone: updatedUser.phone,
        role: updatedUser.role,
        emailVerified: updatedUser.emailVerified,
        onboardingComplete: updatedUser.onboardingComplete,
      },
    })
  } catch (error) {
    console.error(error)

    res.status(500).json({
      error: "Failed to verify email",
    })
  }
})

/* LOGIN */

app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({
        error: "Email and password are required",
      })
    }

    const normalizedEmail = email.trim().toLowerCase()

    const user = await prisma.user.findUnique({
      where: {
        email: normalizedEmail,
      },
    })

    if (!user || !user.passwordHash) {
      return res.status(401).json({
        error: "Invalid email or password",
      })
    }

    const passwordMatches = await bcrypt.compare(
      password,
      user.passwordHash
    )

    if (!passwordMatches) {
      return res.status(401).json({
        error: "Invalid email or password",
      })
    }

    if (!user.emailVerified) {
      return res.status(403).json({
        error: "Please verify your email before logging in",
        emailVerified: false,
      })
    }

    const token = jwt.sign(
      {
        userId: user.id,
        email: user.email,
        role: user.role,
      },
      JWT_SECRET,
      {
        expiresIn: "7d",
      }
    )

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        emailVerified: user.emailVerified,
        onboardingComplete: user.onboardingComplete,
      },
    })
  } catch (error) {
    console.error(error)

    res.status(500).json({
      error: "Failed to login",
    })
  }
})

/* =========================
   CHURCHES
========================= */

app.get("/api/churches", async (req, res) => {
  try {
    const churches = await prisma.church.findMany({
      orderBy: {
        name: "asc",
      },
    })

    res.json(churches)
  } catch (error) {
    console.error(error)
    res.status(500).json({
      error: "Failed to fetch churches",
    })
  }
})

app.get("/api/churches/:id", async (req, res) => {
  try {
    const church = await prisma.church.findUnique({
      where: { id: req.params.id },
      select: {
        id: true, name: true, description: true, address: true,
        county: true, town: true, phone: true, email: true,
        website: true, logo: true, coverImage: true, pastor: true,
        serviceTime: true, theme: true, createdAt: true, updatedAt: true,
      },
    });

    if (!church) {
      return res.status(404).json({ error: "Church not found" });
    }

    return res.json({ church });
  } catch (error) {
    console.error("Failed to fetch church:", error);
    return res.status(500).json({ error: "Failed to fetch church" });
  }
});

app.post("/api/churches", async (req, res) => {
  try {
    const {
      name,
      description,
      address,
      county,
      town,
      latitude,
      longitude,
      phone,
      email,
      website,
      logo,
      coverImage,
      pastor,
      serviceTime,
      theme,
    } = req.body

    if (!name || !name.trim()) {
      return res.status(400).json({
        error: "Church name is required",
      })
    }

    const church = await prisma.church.create({
      data: {
        name: name.trim(),
        description: description || null,
        address: address || null,
        county: county || null,
        town: town || null,
        latitude:
          latitude !== undefined && latitude !== ""
            ? Number(latitude)
            : null,
        longitude:
          longitude !== undefined && longitude !== ""
            ? Number(longitude)
            : null,
        phone: phone || null,
        email: email || null,
        website: website || null,
        logo: logo || null,
        coverImage: coverImage || null,
        pastor: pastor || null,
        serviceTime: serviceTime || null,
        theme: theme || null,
      },
    })

    res.status(201).json(church)
  } catch (error) {
    console.error(error)
    res.status(500).json({
      error: "Failed to create church",
    })
  }
})

app.put("/api/churches/:id", async (req, res) => {
  try {
    const {
      name,
      description,
      address,
      county,
      town,
      latitude,
      longitude,
      phone,
      email,
      website,
      logo,
      coverImage,
      pastor,
      serviceTime,
      theme,
    } = req.body

    if (!name || !name.trim()) {
      return res.status(400).json({
        error: "Church name is required",
      })
    }

    const church = await prisma.church.update({
      where: {
        id: req.params.id,
      },
      data: {
        name: name.trim(),
        description: description || null,
        address: address || null,
        county: county || null,
        town: town || null,
        latitude:
          latitude !== undefined && latitude !== ""
            ? Number(latitude)
            : null,
        longitude:
          longitude !== undefined && longitude !== ""
            ? Number(longitude)
            : null,
        phone: phone || null,
        email: email || null,
        website: website || null,
        logo: logo || null,
        coverImage: coverImage || null,
        pastor: pastor || null,
        serviceTime: serviceTime || null,
        theme: theme || null,
      },
    })

    res.json(church)
  } catch (error) {
    console.error(error)
    res.status(500).json({
      error: "Failed to update church",
    })
  }
})

app.delete("/api/churches/:id", async (req, res) => {
  try {
    await prisma.church.delete({
      where: {
        id: req.params.id,
      },
    })

    res.json({
      message: "Church deleted successfully",
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({
      error: "Failed to delete church",
    })
  }
})

/* =========================
   USERS
========================= */

app.get("/api/users", async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      orderBy: {
        createdAt: "desc",
      },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        authProvider: true,
        role: true,
        emailVerified: true,
        onboardingComplete: true,
        createdAt: true,
        updatedAt: true,
        churches: {
          include: {
            church: true,
          },
        },
      },
    })

    res.json(users)
  } catch (error) {
    console.error(error)
    res.status(500).json({
      error: "Failed to fetch users",
    })
  }
})

/* =========================
   SERVER
========================= */

const PORT = 5000

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})