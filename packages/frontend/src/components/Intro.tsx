import type { ReactNode } from 'react';
import { PORTAL_ID, SCHEMA_ID } from '../utils/constants';
import './Intro.css';

const EXPLORER_URL = 'https://explorer.ver.ax/linea';

export const Intro = ({ children }: { children?: ReactNode }) => {
  return (
    <div className="intro">
      <section className="intro-hero" aria-labelledby="intro-title">
        <h2 id="intro-title">Verify Discord server membership on Linea</h2>
        <p className="intro-lead">
          Turn a Discord server membership into a Verax attestation tied to your wallet. Apps and
          communities on Linea can then check it on-chain, without access to your Discord account.
        </p>
        <ol className="intro-steps" aria-label="Steps">
          <li>Connect a Linea wallet</li>
          <li>Connect Discord</li>
          <li>Attest a server</li>
        </ol>
        {children}
      </section>

      <figure className="intro-preview">
        <div className="preview-card">
          <div className="preview-head">
            <span className="preview-kind">Verax attestation</span>
            <span className="preview-badge">Linea</span>
          </div>
          <dl className="preview-fields">
            <div>
              <dt>Subject</dt>
              <dd className="mono">0x71C7…976F</dd>
            </div>
            <div>
              <dt>Server ID</dt>
              <dd className="mono">1062418829416255499</dd>
            </div>
            <div>
              <dt>Server name</dt>
              <dd>Linea Builders</dd>
            </div>
            <div>
              <dt>Expires</dt>
              <dd>30 days after Discord sign-in</dd>
            </div>
          </dl>
        </div>
        <figcaption>Example record. The values are illustrative.</figcaption>
      </figure>

      <section aria-labelledby="who-title">
        <h2 id="who-title">Who it helps</h2>
        <ul className="intro-cards">
          <li>
            <h3>Community members</h3>
            <p>
              Show that your wallet belongs to a member of a server, without sharing a username.
            </p>
          </li>
          <li>
            <h3>Community teams</h3>
            <p>Gate an allowlist, a claim or a role on wallets that hold a valid attestation.</p>
          </li>
          <li>
            <h3>Builders</h3>
            <p>
              Read the attestations with the Verax SDK, subgraph or explorer, like any Verax data.
            </p>
          </li>
        </ul>
      </section>

      <section aria-labelledby="what-title">
        <h2 id="what-title">What is attested</h2>
        <p>
          You get one attestation per server, under the{' '}
          <a
            href={`${EXPLORER_URL}/schemas/${SCHEMA_ID}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Discord schema
          </a>
          . It contains:
        </p>
        <ul className="intro-list">
          <li>your wallet address, as the subject;</li>
          <li>the server ID and the server name;</li>
          <li>an expiration date, 30 days after you connect Discord.</li>
        </ul>
        <p>
          It does not contain your Discord user ID, username, roles or messages. Discord access uses
          only the <code>identify</code> and <code>guilds</code> scopes.
        </p>
      </section>

      <section aria-labelledby="how-title">
        <h2 id="how-title">How verification works</h2>
        <ol className="intro-list">
          <li>Discord tells the app backend which servers your account is in.</li>
          <li>
            The backend signs each server for your wallet with an EIP-712 signature. The signature
            includes the expiration date.
          </li>
          <li>
            You send the transaction. The{' '}
            <a
              href={`${EXPLORER_URL}/portals/${PORTAL_ID}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              DiscordPortal
            </a>{' '}
            contract checks the signature, the schema, the fee, and that the sender is the subject.
          </li>
          <li>
            Verax stores the attestation. Anyone can read it on the{' '}
            <a href={EXPLORER_URL} target="_blank" rel="noopener noreferrer">
              Verax Explorer
            </a>
            .
          </li>
        </ol>
      </section>

      <section aria-labelledby="needs-title">
        <h2 id="needs-title">Before you start</h2>
        <ul className="intro-list">
          <li>A wallet on Linea Mainnet or Linea Sepolia.</li>
          <li>ETH on that network for the 0.0001 ETH portal fee and the gas.</li>
          <li>A Discord account that is a member of the server.</li>
        </ul>
      </section>

      <section aria-labelledby="limits-title">
        <h2 id="limits-title">Limitations</h2>
        <ul className="intro-list">
          <li>The attestation is public. Anyone can link your wallet to the server name and ID.</li>
          <li>It proves membership when you signed in, not later. It expires after 30 days.</li>
          <li>You cannot revoke it yourself. Only the portal owner can revoke it.</li>
          <li>
            Verifiers trust the backend signer and the Discord API. It does not prove roles or
            activity.
          </li>
          <li>The app lists up to 1,000 servers per account.</li>
        </ul>
      </section>
    </div>
  );
};
