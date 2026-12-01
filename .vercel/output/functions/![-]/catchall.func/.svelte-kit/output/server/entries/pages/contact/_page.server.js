import nodemailer from "nodemailer";
import { D as DEV } from "../../../chunks/false.js";
const dev = DEV;
const RECAPTCHA_SECRET_KEY = "6LdIHNcpAAAAAM_n2lfTNiurA-g1zDY85xf_jNkc";
const PRODUCTION_SMTP_HOST = "email-smtp.us-east-2.amazonaws.com";
const PRODUCTION_SMTP_PORT = "587";
const PRODUCTION_SMTP_USER = "AKIAXHBWGT3G6EXNX5OD";
const PRODUCTION_SMTP_PASS = "BNTnQATvm0vW8WxTeD/f5xlOpD8BGu73guwg9W/m3O+5";
const spamWords = [
  // Financial scams
  "winner",
  "prize",
  "cash",
  "urgent",
  "risk-free",
  "guaranteed",
  "no obligation",
  "no charge",
  "act now",
  "exclusive deal",
  "get paid",
  "easy money",
  "fast cash",
  "seo",
  "near the top of the rankings",
  "work from home",
  "earn money",
  "quick cash",
  "make money fast",
  "financial freedom",
  "wealth building",
  "high returns",
  "investment scheme",
  "pyramid scheme",
  "mlm",
  "multi level marketing",
  // Questionable products/services
  "franchise",
  "viagra",
  "cialis",
  "pharmacy",
  "prescription",
  "weight loss",
  "diet pill",
  "enlarge",
  "enhancement",
  "crypto",
  "bitcoin",
  "forex",
  "trading",
  "casino",
  "poker",
  "slots",
  "betting",
  "gambling",
  "dietary supplement",
  "health supplement",
  "male enhancement",
  "penis enlargement",
  "breast enhancement",
  "anti aging",
  "wrinkle cream",
  "acne treatment",
  "hair loss",
  "weight loss supplement",
  "fat burner",
  "diet pill",
  "muscle building",
  "steroid",
  "nft",
  "token",
  "ico",
  "initial coin offering",
  // Pressure tactics
  "limited offer",
  "don't delete",
  "don't miss out",
  "once in a lifetime",
  "while supplies last",
  "time sensitive",
  "expires today",
  "call now",
  "apply now",
  "instant approval",
  "congratulations",
  "selected",
  "you've been chosen",
  "last chance",
  "final notice",
  "urgent response required",
  "immediate action required",
  "limited time only",
  "exclusive opportunity",
  "special promotion",
  "limited availability",
  "first come first serve",
  "act fast",
  "don't wait",
  "hurry up",
  // Other common spam indicators
  "no spam",
  "not spam",
  "this is not spam",
  "unsubscribe",
  "opt out",
  "bulk email",
  "miracle",
  "breakthrough",
  "secret of",
  "revealed",
  "discovery",
  "revolutionary",
  "transform your life",
  "change your life",
  "life changing",
  "never before seen",
  "exclusive access",
  "insider information",
  "confidential information",
  "private offer",
  "special access",
  "vip access",
  "exclusive membership",
  "premium access",
  "limited access",
  // Contact/URL manipulation
  "dear webmaster",
  "dear website owner",
  "contact list",
  "mailing list",
  "click below",
  "click the link",
  "hidden",
  "privately",
  "confidential",
  "dear sir",
  "dear madam",
  "dear friend",
  "dear valued customer",
  "dear website visitor",
  "dear internet user",
  "dear email user",
  "dear account holder",
  "dear member",
  "dear subscriber",
  "dear customer",
  "dear client",
  "dear partner",
  "dear associate",
  "dear colleague",
  "dear business owner",
  // Technical spam
  "traffic generation",
  "website traffic",
  "backlinks",
  "guaranteed ranking",
  "search engine submission",
  "social media marketing",
  "digital marketing",
  "link building",
  "web development services",
  "web design services",
  "seo services",
  "seo optimization",
  "seo package",
  "seo expert",
  "seo specialist",
  "seo consultant",
  "seo agency",
  "seo company",
  "seo firm",
  "seo professional",
  "seo master",
  "seo guru",
  "seo wizard",
  "seo ninja",
  "seo rockstar"
];
const actions = {
  default: async ({ request }) => {
    const data = await request.formData();
    const submissionTime = /* @__PURE__ */ new Date();
    const formStartTime = parseInt(data.get("form-start-time") || "0");
    if (submissionTime - formStartTime < 4e3) {
      return {
        status: 400,
        body: {
          error: "Form submitted too quickly. Please try again."
        },
        success: false
      };
    }
    const message = data.get("message")?.toString().toLowerCase() || "";
    const username = data.get("username")?.toString().toLowerCase() || "";
    const spamPatterns = [
      /(?:whatsapp|telegram|signal|viber|messenger)/i,
      /(?:rank|ranking|top\s*\d+)/i,
      /(?:seo|optimization|optimize)/i,
      /(?:affordable|cheap|low\s*cost)/i,
      /(?:contact\s*us|reach\s*out|get\s*in\s*touch)/i
    ];
    const containsSpamPattern = spamPatterns.some((pattern) => pattern.test(message));
    const containsSpamKeyword = spamWords.some((keyword) => {
      const regex = new RegExp(`\\b${keyword}\\b`, "i");
      return regex.test(message) || regex.test(username);
    });
    if (containsSpamPattern || containsSpamKeyword) {
      return {
        status: 400,
        body: {
          error: "Your message contains prohibited content. Please revise and try again."
        },
        success: false
      };
    }
    const response = await fetch("https://www.google.com/recaptcha/api/siteverify", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded"
      },
      body: `secret=${RECAPTCHA_SECRET_KEY}&response=${data.get("g-recaptcha-response")}`
    });
    const recaptcha = await response.json();
    if (!recaptcha.success) {
      return {
        status: 400,
        body: {
          error: "reCAPTCHA failed. Please try again."
        },
        success: false
      };
    }
    const transportConfig = {
      host: PRODUCTION_SMTP_HOST,
      port: PRODUCTION_SMTP_PORT,
      auth: {
        user: PRODUCTION_SMTP_USER,
        pass: PRODUCTION_SMTP_PASS
      }
    };
    const transport = nodemailer.createTransport(transportConfig);
    const recipientEmail = "ahpcdayschool@gmail.com";
    try {
      await transport.sendMail({
        from: "hello@ahpcdayschool.com",
        to: recipientEmail,
        cc: dev ? "" : "brandon@toddly.app",
        replyTo: safeGet(data, "email"),
        subject: `${dev ? "[DEV] " : ""}New Contact Form Submission`,
        html: `
                    <h1>Contact Form Submission</h1>
                    <p><strong>Name:</strong> ${escapeHtml(safeGet(data, "username"))}</p>
                    <p><strong>Email:</strong> ${escapeHtml(safeGet(data, "email"))}</p>
                    <p><strong>Phone:</strong> ${escapeHtml(safeGet(data, "phone"))}</p>
                    <p><strong>DOB:</strong> ${escapeHtml(formatDate(safeGet(data, "dob")))}</p>
                    <p><strong>Message:</strong> ${escapeHtml(safeGet(data, "message"))}</p>
                `
      });
      return {
        status: 200,
        body: {
          success: true
        }
      };
    } catch (error) {
      console.error("Full error details:", error);
      console.error("Error name:", error.name);
      console.error("Error message:", error.message);
      console.error("Error stack:", error.stack);
      return {
        status: 500,
        body: {
          error: `Failed to send email: ${error.message}`,
          success: false
        }
      };
    }
  }
};
function escapeHtml(unsafe) {
  return unsafe.toString().replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}
function safeGet(formData, key) {
  const value = formData.get(key);
  if (value == null || value === "") {
    return key === "dob" ? "Not born yet" : "";
  }
  return value;
}
function formatDate(dateString) {
  if (!dateString || dateString === "Not born yet") return dateString;
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}
export {
  actions
};
