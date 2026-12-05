import { PORTAL_ID, PORTAL_ID_TESTNET, SCHEMA_ID } from '../utils/constants';

const example = `import { VeraxSdk } from '@verax-attestation-registry/verax-sdk';

const sdk = new VeraxSdk(VeraxSdk.DEFAULT_LINEA_MAINNET);
const records = await sdk.attestation.findBy(20, 0, {
  subject, // The wallet address to check
  schema: '${SCHEMA_ID}',
  portal: '${PORTAL_ID.toLowerCase()}',
  revoked: false,
});
const active = records.filter(({ expirationDate }) =>
  Number(expirationDate) > Math.floor(Date.now() / 1000)
);
console.log(active);`;

export const Builders = () => (
  <section aria-labelledby="builders-title">
    <h2 id="builders-title">For builders</h2>
    <dl className="builder-details">
      <dt>Schema ID</dt>
      <dd>
        <code>{SCHEMA_ID}</code>
      </dd>
      <dt>Linea Mainnet portal</dt>
      <dd>
        <code>{PORTAL_ID}</code>
      </dd>
      <dt>Linea Sepolia portal</dt>
      <dd>
        <code>{PORTAL_ID_TESTNET}</code>
      </dd>
    </dl>
    <p>
      Set <code>subject</code> to the wallet address to read the first page of Linea Mainnet
      records. Check the server ID in the decoded payload before granting access.
    </p>
    <pre className="builder-example" tabIndex={0} aria-label="Verax SDK example">
      <code>{example}</code>
    </pre>
  </section>
);
