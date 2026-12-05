import type { ReactNode } from 'react';
import './Header.css';

const Header = ({ children }: { children?: ReactNode }) => {
  return (
    <header className="header">
      <div className="header-content">
        <p className="header-title">Discord Attestation</p>
        {children}
      </div>
    </header>
  );
};

export default Header;
