import React from 'react'
import { useTranslation } from 'react-i18next'

const PROFILE_IMAGE = '/videos/image/kakda.jpeg'

export default function Team() {
  const { t } = useTranslation()

  return (
    <div className="py-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
      <div className="text-center mb-16">
        <span className="font-label-caps text-label-caps text-primary tracking-[0.3em] uppercase block mb-2">
          {t('team.label')}
        </span>
        <h2 className="font-headline-md text-headline-md text-white mb-4">{t('team.title')}</h2>
        <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl mx-auto">
          {t('team.subtitle')}
        </p>
      </div>

      {/* ===== Org Chart ===== */}
      <div className="org-chart">
        <ul>
          {/* President */}
          <li>
            <div className="card card-president">
              <img src={PROFILE_IMAGE} alt={t('team.leader_name')} />
              <h3>{t('team.leader_name')}</h3>
              <p>{t('team.leader_role')}</p>
            </div>

            {/* Vice Presidents */}
            <ul>
              <li>
                <div className="card card-vice">
                  <img src={PROFILE_IMAGE} alt={t('team.vice1_name')} />
                  <h3>{t('team.vice1_name')}</h3>
                  <p>{t('team.vice1_role')}</p>
                </div>
              </li>
              <li>
                <div className="card card-vice">
                  <img src={PROFILE_IMAGE} alt={t('team.vice2_name')} />
                  <h3>{t('team.vice2_name')}</h3>
                  <p>{t('team.vice2_role')}</p>
                </div>

                {/* Teams */}
                <ul>
                  {/* Monkey Team */}
                  <li>
                    <div className="card card-team">
                      <img src={PROFILE_IMAGE} alt={t('team.monkey_leader')} />
                      <h3>{t('team.monkey_leader')}</h3>
                      <p>{t('team.monkey_role')}</p>
                    </div>
                    <ul>
                      <li><div className="card card-member"><img src={PROFILE_IMAGE} alt={t('team.monkey_1')} /><h4>{t('team.monkey_1')}</h4></div></li>
                      <li><div className="card card-member"><img src={PROFILE_IMAGE} alt={t('team.monkey_2')} /><h4>{t('team.monkey_2')}</h4></div></li>
                      <li><div className="card card-member"><img src={PROFILE_IMAGE} alt={t('team.monkey_3')} /><h4>{t('team.monkey_3')}</h4></div></li>
                    </ul>
                  </li>
                  {/* Giant Team */}
                  <li>
                    <div className="card card-team">
                      <img src={PROFILE_IMAGE} alt={t('team.giant_leader')} />
                      <h3>{t('team.giant_leader')}</h3>
                      <p>{t('team.giant_role')}</p>
                    </div>
                    <ul>
                      <li><div className="card card-member"><img src={PROFILE_IMAGE} alt={t('team.giant_1')} /><h4>{t('team.giant_1')}</h4></div></li>
                      <li><div className="card card-member"><img src={PROFILE_IMAGE} alt={t('team.giant_2')} /><h4>{t('team.giant_2')}</h4></div></li>
                      <li><div className="card card-member"><img src={PROFILE_IMAGE} alt={t('team.giant_3')} /><h4>{t('team.giant_3')}</h4></div></li>
                    </ul>
                  </li>
                  {/* Stage Director Team */}
                  <li>
                    <div className="card card-team">
                      <img src={PROFILE_IMAGE} alt={t('team.stage_leader')} />
                      <h3>{t('team.stage_leader')}</h3>
                      <p>{t('team.stage_role')}</p>
                    </div>
                    <ul>
                      <li><div className="card card-member"><img src={PROFILE_IMAGE} alt={t('team.stage_1')} /><h4>{t('team.stage_1')}</h4></div></li>
                      <li><div className="card card-member"><img src={PROFILE_IMAGE} alt={t('team.stage_2')} /><h4>{t('team.stage_2')}</h4></div></li>
                      <li><div className="card card-member"><img src={PROFILE_IMAGE} alt={t('team.stage_3')} /><h4>{t('team.stage_3')}</h4></div></li>
                    </ul>
                  </li>
                  {/* Female Team */}
                  <li>
                    <div className="card card-team">
                      <img src={PROFILE_IMAGE} alt={t('team.female_leader')} />
                      <h3>{t('team.female_leader')}</h3>
                      <p>{t('team.female_role')}</p>
                    </div>
                    <ul>
                      <li><div className="card card-member"><img src={PROFILE_IMAGE} alt={t('team.female_1')} /><h4>{t('team.female_1')}</h4></div></li>
                      <li><div className="card card-member"><img src={PROFILE_IMAGE} alt={t('team.female_2')} /><h4>{t('team.female_2')}</h4></div></li>
                      <li><div className="card card-member"><img src={PROFILE_IMAGE} alt={t('team.female_3')} /><h4>{t('team.female_3')}</h4></div></li>
                    </ul>
                  </li>
                  {/* Elder Team */}
                  <li>
                    <div className="card card-team">
                      <img src={PROFILE_IMAGE} alt={t('team.elder_leader')} />
                      <h3>{t('team.elder_leader')}</h3>
                      <p>{t('team.elder_role')}</p>
                    </div>
                    <ul>
                      <li><div className="card card-member"><img src={PROFILE_IMAGE} alt={t('team.elder_1')} /><h4>{t('team.elder_1')}</h4></div></li>
                      <li><div className="card card-member"><img src={PROFILE_IMAGE} alt={t('team.elder_2')} /><h4>{t('team.elder_2')}</h4></div></li>
                      <li><div className="card card-member"><img src={PROFILE_IMAGE} alt={t('team.elder_3')} /><h4>{t('team.elder_3')}</h4></div></li>
                    </ul>
                  </li>
                </ul>
              </li>
            </ul>
          </li>
        </ul>
      </div>

      {/* ===== Org Chart Styles ===== */}
      <style>{`
        .org-chart {
          display: flex;
          justify-content: center;
          overflow-x: auto;
          padding: 20px 0;
        }
        .org-chart ul {
          position: relative;
          padding-top: 30px;
          display: flex;
          justify-content: center;
          list-style: none;
          margin: 0;
          padding-left: 0;
        }
        .org-chart li {
          list-style: none;
          text-align: center;
          position: relative;
          padding: 30px 15px 0;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .org-chart li::before,
        .org-chart li::after {
          content: '';
          position: absolute;
          top: 0;
          width: 50%;
          height: 30px;
          border-top: 2px solid var(--primary-container, #d4af37);
        }
        .org-chart li::before { right: 50%; }
        .org-chart li::after {
          left: 50%;
          border-left: 2px solid var(--primary-container, #d4af37);
        }
        .org-chart li:only-child::before,
        .org-chart li:only-child::after { display: none; }
        .org-chart li:first-child::before,
        .org-chart li:last-child::after { border: none; }
        .org-chart ul ul::before {
          content: '';
          position: absolute;
          left: 50%;
          top: 0;
          width: 2px;
          height: 30px;
          background: var(--primary-container, #d4af37);
        }

        .card {
          width: 150px;
          background: var(--surface-container, #20201f);
          border-radius: 12px;
          padding: 14px 12px;
          border: 1px solid var(--outline-variant, #4d4635);
          transition: all 0.3s ease;
        }
        .card:hover {
          border-color: var(--primary, #f2ca50);
          box-shadow: 0 8px 25px rgba(212, 175, 55, 0.2);
          transform: translateY(-2px);
        }
        .card img {
          width: 55px;
          height: 55px;
          border-radius: 50%;
          display: block;
          margin: 0 auto;
          object-fit: cover;
          border: 2px solid transparent;
          transition: border-color 0.3s ease;
        }
        .card:hover img { border-color: var(--primary, #f2ca50); }
        .card h3, .card h4 {
          margin-top: 8px;
          font-size: 13px;
          font-family: var(--font-display, 'Be Vietnam Pro', sans-serif);
          font-weight: 600;
          color: var(--on-surface, #e5e2e1);
        }
        .card h4 { font-size: 11px; margin-top: 6px; }
        .card p {
          margin-top: 3px;
          font-size: 9px;
          font-family: var(--font-label, 'Hanken Grotesk', sans-serif);
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--primary, #f2ca50);
        }

        .card-president { border-top: 5px solid #f2ca50; width: 180px; }
        .card-vice { border-top: 5px solid #e9c349; width: 160px; }
        .card-team { border-top: 5px solid #d4af37; }
        .card-member {
          border-top: 3px solid #a68a2a;
          padding: 10px 10px;
          width: 120px;
        }
        .card-member img { width: 40px; height: 40px; }
        .card-member h4 { font-size: 10px; }

        @media (max-width: 900px) {
          .org-chart ul { flex-direction: column; align-items: center; }
          .org-chart li { padding: 15px 0; }
          .org-chart li::before,
          .org-chart li::after,
          .org-chart ul ul::before { display: none; }
          .card { width: 200px; }
          .card-member { width: 180px; }
        }
      `}</style>
    </div>
  )
}