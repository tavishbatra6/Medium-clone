export async function hashPassword(
  password: string,
  providedSalt?: Uint8Array
): Promise<string> {
  const encoder = new TextEncoder(); //for converting string to byte array
  const salt = providedSalt || crypto.getRandomValues(new Uint8Array(16));
  //transforming password to web crypto for usage
  const keyValue = await crypto.subtle.importKey(
    "raw", // format of key(password) for importing
    encoder.encode(password),
    { name: "PBKDF2" }, // algorithm
    false,
    ["deriveBits", "deriveKey"] // where it can be used
  );

  // to derive a new key from base key (adding salt)
  const key = await crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt,
      iterations: 100000,
      hash: "SHA-256",
    },
    keyValue,
    { name: "AES-GCM", length: 256 },
    true,
    ["encrypt", "decrypt"]
  );

  const exportKey = await crypto.subtle.exportKey("raw", key);

  const hashedBuffer = new Uint8Array(exportKey);
  const hashedArray = Array.from(hashedBuffer);
  const hashHex = hashedArray
    .map((b) => b.toString(16).padStart(2, "0")) // ensures '9' -> '09' (takes 2 character)
    .join("");
  const saltHex = Array.from(salt)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");

  return `${saltHex}:${hashHex}`;
}

export async function verifyPassword(
  storedHash: string,
  password: string
): Promise<boolean> {
  const [saltHex, originalHash] = storedHash.split(":");

  const matchResult = saltHex.match(/.{1,2}/g); // extracts pair of hex characters -> return null if the salt is not formed properly
  if (!matchResult) throw new Error("Invalid salt format");

  const salt = new Uint8Array(matchResult.map((byte) => parseInt(byte, 16)));
  const attemptHashWithSalt = await hashPassword(password, salt);
  const [, attemptHash] = attemptHashWithSalt.split(":");
  return attemptHash === originalHash;
}
