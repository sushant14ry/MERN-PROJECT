const ShareModel = require("../model/share.model");
const nodemailer = require("nodemailer");

const conn = nodemailer.createTransport({
  host: "smtp.gmail.com",
  auth: {
    user: process.env.User_Email,
    pass: process.env.User_Password,
  },
});

const getEmailTemplate = (link) => {
  return `<!DOCTYPE html>
            <html>
            <head>
            <meta charset="UTF-8">
            <title>File Download</title>
            </head>

            <body style="margin:0;padding:0;background-color:#f4f6f8;font-family:Arial,Helvetica,sans-serif;">

            <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f6f8;padding:30px 0;">
            <tr>
            <td align="center">

            <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.08);padding:30px;">

            <tr>
            <td style="text-align:center;padding-bottom:20px;">
            <h2 style="margin:0;color:#333333;">Your File is Ready</h2>
            </td>
            </tr>

            <tr>
            <td style="color:#555555;font-size:15px;line-height:1.6;">
            Hello,<br><br>

            You have received a file from our system. Click the button below to download your file securely.
            </td>
            </tr>

            <tr>
            <td align="center" style="padding:30px 0;">
            <a href="${link}" download="demo.png" 
            style="background-color:#4CAF50;color:#ffffff;text-decoration:none;padding:14px 28px;border-radius:6px;font-size:16px;font-weight:bold;display:inline-block;">
            Download File
            </a>
            </td>
            </tr>

            <tr>
            <td style="color:#555555;font-size:14px;line-height:1.6;">
            <strong>File Name:</strong> {{file_name}} <br>
            <strong>File Size:</strong> {{file_size}} <br>
            <strong>Expires In:</strong> {{expiry_time}}
            </td>
            </tr>

            <tr>
            <td style="padding-top:20px;color:#777777;font-size:13px;line-height:1.6;">
            ⚠️ This download link will expire after the specified validity period.  
            Please download the file before it expires.
            </td>
            </tr>

            <tr>
            <td style="padding-top:30px;border-top:1px solid #eeeeee;color:#999999;font-size:12px;text-align:center;">
            If you did not request this file, you can safely ignore this email.<br><br>

            © 2026 Your Company
            </td>
            </tr>

            </table>

            </td>
            </tr>
            </table>

            </body>
            </html>`;
};

const ShareFile = async (req, res) => {
  try {
    const { email, fileId } = req.body;
    const link = `http://localhost:5000/api/file/download/${fileId}`;
    const options = {
      from: process.env.User_Email,
      to: email,
      subject: "Filemoon - New File Reciept",
      html: getEmailTemplate(link),
    };

    const payload = {
      user: req.user.id,
      reciever: email,
      file: fileId,
    };

    Promise.all([ShareModel.create(payload), conn.sendMail(options)]);
    res.status(200).json({ message: "Email Sent" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const FetchHistory = async (req, res) => {
  try {
    const { limit } = req.query;
    const history = await ShareModel.find({ user: req.user.id })
      // .populate("user", "fullname email mobile -_id")
      .populate("file", "filename size")
      .sort({ createdAt: -1 })
      .limit(limit);
    res.status(200).json(history || []);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  ShareFile,
  FetchHistory,
};
