export default () => ({
  auth: {
    google: {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: process.env.GOOGLE_CALLBACK_URL,
    },
    redirect: {
      success: process.env.REDIRECT_SUCCESS,
    },
  },
  jwt: { secret: process.env.JWT_SECRET },
  database: { url: process.env.DATABASE_URL },
});
