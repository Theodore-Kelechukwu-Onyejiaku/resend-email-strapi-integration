import type { Core } from "@strapi/strapi";

export default {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   *
   * This gives you an opportunity to extend code.
   */
  register(/* { strapi }: { strapi: Core.Strapi } */) {},

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   *
   * This gives you an opportunity to set up your data model,
   * run jobs, or perform some special logic.
   */
  bootstrap({ strapi }: { strapi: Core.Strapi }) {
    const sendTestEmail = async () => {
      await strapi.plugins.email.services.email.send({
        to: process.env.RESEND_USER_EMAIL,
        text: "Hello Theodore! Testing Resend and Strapi integration ",
        subject: "Testing Resend Provider",
      });
    };

    // sendTestEmail();
  },
};
