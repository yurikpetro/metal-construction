export function getJwtSecretKey(): Uint8Array {
  const s =
    process.env.JWT_SECRET && process.env.JWT_SECRET.length >= 16
      ? process.env.JWT_SECRET
      : process.env.NODE_ENV === "production"
        ? null
        : "dev-insecure-jwt-secret!!";
  if (!s) {
    throw new Error("JWT_SECRET must be set (min 16 chars) in production");
  }
  return new TextEncoder().encode(s);
}
