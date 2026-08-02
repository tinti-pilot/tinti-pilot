module.exports = {
  apps: [
    {
      name: "tinti-pilot",
      script: "npm",
      args: "start",
      env: {
        NODE_ENV: "production",
        PORT: process.env.PORT || 3000,
      },
    },
  ],
};
