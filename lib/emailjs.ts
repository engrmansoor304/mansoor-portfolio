import emailjs from "@emailjs/browser";

export const EMAILJS_CONFIG = {
  serviceId: "service_yl0c1ot",       // Replace with your EmailJS service ID
  templateId: "template_qvqpxwn",     // Replace with your EmailJS template ID
  publicKey: "RUPFVAUyO3zBI6iSs",       // Replace with your EmailJS public key
};

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export async function sendEmail(formData: ContactFormData): Promise<void> {
  await emailjs.send(
    EMAILJS_CONFIG.serviceId,
    EMAILJS_CONFIG.templateId,
    {
      from_name: formData.name,
      from_email: formData.email,
      subject: formData.subject,
      message: formData.message,
      to_name: "Mansoor Ali",
    },
    EMAILJS_CONFIG.publicKey
  );
}