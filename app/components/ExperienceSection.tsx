import { teachingExperience } from "../data/experience";
import { profile } from "../data/profile";

export function ExperienceSection() {
  return (
    <section className="experience-section" id="experience">
      <div className="shell">
        <div className="section-heading experience-heading">
          <div>
            <p className="section-index">02 / Experience</p>
            <h2>Technical depth, shared clearly.</h2>
          </div>
          <p>{teachingExperience.progressionSummary}</p>
        </div>

        <div className="experience-group">
          <div className="experience-institution">
            <p className="experience-group-label">{teachingExperience.heading}</p>
            {profile.institutionName && <h3>{profile.institutionName}</h3>}
            <p>Two part-time appointments</p>
          </div>

          <div className="experience-timeline">
            {teachingExperience.roles.map((role) => {
              const roleTitle = role.officialTitle ?? role.displayTitle;
              const confirmedEndDate = role.current ? role.expectedEndDate : role.endDate;
              const hasCalendarYear = Boolean(role.startDate && /\d{4}/.test(role.startDate));
              const exactPeriod = role.startDate && confirmedEndDate
                ? `${role.startDate} — ${confirmedEndDate}${hasCalendarYear ? "" : ` · ${role.approximatePeriod}`}`
                : role.approximatePeriod;

              return (
                <article className="experience-role" key={role.id}>
                  <div className="experience-rail" aria-hidden="true"><span /></div>
                  <div className="experience-role-body">
                    <div className="experience-role-meta">
                      <span>{role.engagementType}</span>
                      <span>{role.current ? "Current" : "Previous"}</span>
                    </div>
                    <h3>{roleTitle}</h3>
                    <p className="experience-period">{exactPeriod}</p>

                    {role.confirmedHighlights.length > 0 && (
                      <ul className="experience-highlights">
                        {role.confirmedHighlights.slice(0, 3).map((highlight) => (
                          <li key={highlight}>{highlight}</li>
                        ))}
                      </ul>
                    )}

                    {role.technologiesOrSubjects.length > 0 && (
                      <ul className="experience-tags" aria-label={`${roleTitle} technologies or subjects`}>
                        {role.technologiesOrSubjects.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
