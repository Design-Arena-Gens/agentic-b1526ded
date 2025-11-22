import Head from 'next/head';

const formatEUR = (value) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(value);

export default function Home() {
  return (
    <>
      <Head>
        <title>Neptune Business Plan ? Piktochart Data Sheet</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="PDF-ready data sheet for Piktochart with tables and chart suggestions." />
      </Head>
      <main className="container">
        <h1>Neptune Business Plan ? Piktochart Data Sheet</h1>
        <div className="subtitle">PDF-ready layout with headings, tables, and chart suggestions</div>

        <section aria-labelledby="capex">
          <div className="heading">
            <h2 id="capex">1?? CAPEX Global</h2>
            <div className="chart-type">Pie / Stacked Bar</div>
          </div>
          <div className="color-key">
            <span className="chip"><i className="swatch" style={{ background: 'var(--blue)' }} />Industrial = Blue</span>
            <span className="chip"><i className="swatch" style={{ background: 'var(--green)' }} />Maritime = Green</span>
            <span className="chip"><i className="swatch" style={{ background: 'var(--orange)' }} />Digital = Orange</span>
            <span className="chip"><i className="swatch" style={{ background: 'var(--grey)' }} />Infra = Grey</span>
          </div>
          <table>
            <thead>
              <tr>
                <th>Platform / Infrastructure</th>
                <th>CAPEX (EUR)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Industrial Platform</td>
                <td>{formatEUR(1200000000)}</td>
              </tr>
              <tr>
                <td>Maritime / Offshore</td>
                <td>{formatEUR(800000000)}</td>
              </tr>
              <tr>
                <td>Digital Campus</td>
                <td>{formatEUR(1500000000)}</td>
              </tr>
              <tr>
                <td>General Infrastructure</td>
                <td>{formatEUR(300000000)}</td>
              </tr>
            </tbody>
          </table>
          <div className="note">Suggested visuals: overall distribution using Pie; CAPEX by platform and year with Stacked Bar.</div>
        </section>

        <section aria-labelledby="revenue">
          <div className="heading">
            <h2 id="revenue">2?? Revenue Model</h2>
            <div className="chart-type">Pie Chart</div>
          </div>
          <div className="color-key">
            <span className="chip"><i className="swatch" style={{ background: 'var(--purple)' }} />Subscriptions = Purple</span>
            <span className="chip"><i className="swatch" style={{ background: 'var(--teal)' }} />Services = Teal</span>
            <span className="chip"><i className="swatch" style={{ background: 'var(--orange)' }} />Licensing = Orange</span>
            <span className="chip"><i className="swatch" style={{ background: 'var(--grey)' }} />Hardware/Infra = Grey</span>
            <span className="chip"><i className="swatch" style={{ background: 'var(--blue)' }} />Marketplace = Blue</span>
          </div>
          <table>
            <thead>
              <tr>
                <th>Revenue Stream</th>
                <th>FY Revenue (EUR)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Platform Subscriptions</td>
                <td>{formatEUR(620000000)}</td>
              </tr>
              <tr>
                <td>Professional & Managed Services</td>
                <td>{formatEUR(340000000)}</td>
              </tr>
              <tr>
                <td>Digital Data Licensing</td>
                <td>{formatEUR(410000000)}</td>
              </tr>
              <tr>
                <td>Hardware / Infrastructure Leasing</td>
                <td>{formatEUR(210000000)}</td>
              </tr>
              <tr>
                <td>Marketplace & Transaction Fees</td>
                <td>{formatEUR(120000000)}</td>
              </tr>
            </tbody>
          </table>
          <div className="note">Suggested visual: Pie chart showing share by stream; optionally add a legend matching the color key.</div>
        </section>

        <div className="actions">
          <a className="button" href="/api/pdf" target="_blank" rel="noopener noreferrer">Download PDF</a>
          <button
            className="button secondary"
            onClick={() => {
              if (typeof window !== 'undefined') window.print();
            }}
          >
            Print / Save as PDF
          </button>
        </div>
      </main>
    </>
  );
}

