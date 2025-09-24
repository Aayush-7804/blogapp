import ContactForm from "@/components/Contact/Contact-Form";
import Head from "next/head";
import React from "react";

function ContactPage() {
  return (
    <>
      <Head>
        <title>Contact me</title>
        <meta name="description" content="Send me your thoughts" />
      </Head>
      <ContactForm />
    </>
  );
}

export default ContactPage;
