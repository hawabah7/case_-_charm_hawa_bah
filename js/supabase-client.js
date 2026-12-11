/**
 * supabase-client.js
 * Case & Charm — Supabase integration
 *
 * Tables required in your Supabase project:
 *   1. contact_messages  — stores contact form submissions
 *      columns: id (uuid, default), created_at (timestamptz, default),
 *               name (text), email (text), subject (text), message (text)
 *
 *   2. newsletter_emails — stores newsletter signups
 *      columns: id (uuid, default), created_at (timestamptz, default),
 *               email (text, unique)
 *
 * HOW TO CONFIGURE:
 *   Replace SUPABASE_URL and SUPABASE_ANON_KEY below with your project values.
 *   Find them at: https://supabase.com/dashboard → your project → Settings → API
 */

const SUPABASE_URL      = "YOUR_SUPABASE_URL";       // e.g. https://xyzxyz.supabase.co
const SUPABASE_ANON_KEY = "YOUR_SUPABASE_ANON_KEY";  // public anon key

/**
 * Generic Supabase insert helper using the REST API directly.
 * No npm package needed — works with plain HTML/JS.
 */
async function supabaseInsert(table, data) {
  if (SUPABASE_URL === "YOUR_SUPABASE_URL") {
    console.warn("Supabase not configured yet. Skipping insert into:", table);
    return false;
  }
  try {
    const response = await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "apikey": SUPABASE_ANON_KEY,
        "Authorization": `Bearer ${SUPABASE_ANON_KEY}`,
        "Prefer": "return=minimal",
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      console.error("Supabase insert error:", err);
      return false;
    }
    return true;
  } catch (error) {
    console.error("Supabase network error:", error);
    return false;
  }
}

/**
 * Save a contact form submission to the contact_messages table.
 * @param {{ name: string, email: string, subject: string, message: string }} payload
 * @returns {Promise<boolean>}
 */
async function saveContactMessage(payload) {
  return supabaseInsert("contact_messages", payload);
}

/**
 * Save a newsletter signup email to the newsletter_emails table.
 * @param {string} email
 * @returns {Promise<boolean>}
 */
async function saveNewsletterEmail(email) {
  return supabaseInsert("newsletter_emails", { email });
}
