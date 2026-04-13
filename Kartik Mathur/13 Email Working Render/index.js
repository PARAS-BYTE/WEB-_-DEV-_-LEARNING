import express from "express";
import dotenv from "dotenv";
import { Resend } from "resend";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

// Initialize Resend client using your API key
const resend = new Resend(process.env.RESEND_API_KEY);

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// ✅ Test route
app.get("/test", (req, res) => {
  res.send({
    msg: Date.now(),
  });
});

// ✅ Send mail route
app.post("/sendmail", async (req, res) => {
  try {
    const { email } = req.body;
    console.log("Sending mail...");

    await resend.emails.send({
      from: "Blinkin <onboarding@resend.dev>", // test sender
      to: email,
      subject: "Hello from Resend ✉️",
      text: "You received this mail using the Resend API successfully!",
    });

    return res.send({
      msg: "Mail sent successfully ✅",
    });
  } catch (err) {
    console.error(err);
    return res.send({
      msg: "Error occurred while sending mail ❌",
      err: err.message,
    });
  }
});

// ✅ Start server
app.listen(PORT, (err) => {
  if (!err) {
    console.log("✅ Successfully running at port", PORT);
  }
});
