export const APP_URL = 'https://alainnicolas.fr/discord/';
export const APP_NAME = 'Discord Attestation';
export const SOCIAL_IMAGE = `${APP_URL}og-image.png`;
export const CONTENT_UPDATED = '2026-12-05';

export const FAQ = [
  {
    question: 'Does the attestation store my Discord username?',
    answer:
      'No. The public record stores the wallet address, the Discord server ID and name, and the expiration date. It does not contain your Discord user ID, username, roles or messages. Anyone reading the record can still link the wallet address to the server.',
  },
  {
    question: 'How much does it cost?',
    answer:
      'Issuing an attestation costs 0.0001 ETH in portal fees, plus gas. You send the transaction from the wallet that will be the subject of the attestation. That wallet needs ETH on the selected network to cover both the fee and the gas.',
  },
  {
    question: 'How long is an attestation valid?',
    answer:
      'It expires 30 days after you connect Discord. The backend includes the expiration date in the signature, and the attestation records it on-chain. The record proves membership when you signed in; it does not prove that you remained in the server afterward.',
  },
  {
    question: 'Can I revoke an attestation?',
    answer:
      'No, you cannot revoke it yourself. Only the portal owner can revoke an attestation. The record is public and shows which server ID and name are associated with your wallet, so consider that public link before submitting the transaction from your wallet.',
  },
  {
    question: 'Which networks are supported?',
    answer:
      'Discord Attestation supports Linea Mainnet and Linea Sepolia. Connect a wallet on one of those networks before connecting Discord. When you send the transaction, the wallet needs enough ETH on that network to cover the portal fee as well as gas.',
  },
  {
    question: 'How can an app check an attestation?',
    answer:
      'An app can read the public record with the Verax SDK, subgraph or explorer. Use the Discord schema and the correct portal for the network to find records for a wallet. Check the server ID and expiration rather than treating a matching wallet alone as proof.',
  },
] as const;
