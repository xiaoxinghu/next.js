/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ["js", "jsx", "ts", "tsx", "org"],
};

const withOrg = require("@next/org")();
module.exports = withOrg(nextConfig);
