export const users = {
  standard: {
    username: process.env.STANDARD_USER!,
    password: process.env.STANDARD_PASS!,
  },
  locked: {
    username: process.env.LOCKED_USER!,
    password: process.env.STANDARD_PASS!,
  },
};
