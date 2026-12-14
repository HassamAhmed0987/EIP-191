import "dotenv/config";
import {
    Wallet,
    hashMessage,
    verifyMessage
} from "ethers";

// =====================================
// 1. WALLET CONFIGURATION
// =====================================

const PRIVATE_KEY = process.env.PRIVATE_KEY;

if (!PRIVATE_KEY) {
    throw new Error("PRIVATE_KEY missing in .env file");
}

const wallet = new Wallet(PRIVATE_KEY);

console.log("\n========== WALLET DETAILS ==========");

console.log("Wallet Address:", wallet.address);


// =====================================
// 2. MESSAGE CREATION
// =====================================

const message = "I am learning EIP-191 Ethereum signatures.";

console.log("\n========== MESSAGE ==========");

console.log("Message:", message);


// =====================================
// 3. EIP-191 MESSAGE HASHING
// =====================================

const messageHash = hashMessage(message);

console.log("\n========== MESSAGE HASH ==========");

console.log("EIP-191 Hash:", messageHash);


// =====================================
// 4. SIGN MESSAGE
// =====================================

const signature = await wallet.signMessage(message);

console.log("\n========== SIGNATURE ==========");

console.log("Signature:", signature);


// =====================================
// 5. VERIFY SIGNATURE
// =====================================

const recoveredAddress = verifyMessage(
    message,
    signature
);

console.log("\n========== VERIFICATION ==========");

console.log("Original Address:", wallet.address);

console.log("Recovered Address:", recoveredAddress);


// =====================================
// 6. COMPARE ADDRESSES
// =====================================

const isValid =
    wallet.address.toLowerCase() ===
    recoveredAddress.toLowerCase();

console.log("\n========== RESULT ==========");

console.log("Signature Valid:", isValid);


// =====================================
// 7. TEST MODIFIED MESSAGE
// =====================================

const modifiedMessage = "I am learning Solidity.";

const modifiedRecoveredAddress = verifyMessage(
    modifiedMessage,
    signature
);

const modifiedIsValid =
    wallet.address.toLowerCase() ===
    modifiedRecoveredAddress.toLowerCase();

console.log("\n========== TAMPER TEST ==========");

console.log("Modified Message:", modifiedMessage);

console.log("Recovered Address:", modifiedRecoveredAddress);

console.log("Signature Valid:", modifiedIsValid);


// =====================================
// 8. INVALID SIGNATURE TEST
// =====================================

try {

    const invalidSignature = signature.slice(0, -4) + "1234";

    const invalidRecoveredAddress = verifyMessage(
        message,
        invalidSignature
    );

    console.log("\nInvalid Signature Recovered:", invalidRecoveredAddress);

    console.log(
        "Invalid Signature Accepted:",
        invalidRecoveredAddress.toLowerCase() === wallet.address.toLowerCase()
    );

} catch (error) {

    console.log("\nInvalid Signature Rejected:", error.message);

}
