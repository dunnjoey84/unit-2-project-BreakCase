//The info page about BreakCase
export default function AboutPage() {
    return (
        <>
            <section className="page-heading">
                <div>
                    <span className="eyebrow">
                        About BreakCase
                    </span>

                    <h1>
                        For the average true crime enjoyer, or the real fanatic.
                    </h1>

                    <p>
                        BreakCase is an app that uses everything we have learned in class and some things ive googled to put together a good
                        system for researching true crime. I love true crime, and when I hear podcasts or watch documentaries, I tend to dive
                        into research. BreakCase helps by making sure all the information anyone finds isnt instantly info-dumped. You can wow
                        all your friends and family with your high level true crime knowledge. I promise they will all be impressed. For sure.
                    </p>
                </div>
            </section>

            <div className="about-grid">

                <article className="info-panel">
                    <h2>
                        What BreakCase Does
                    </h2>

                    <ul>
                        <li>Create case records</li>
                        <li>Edit existing cases</li>
                        <li>Delete cases</li>
                        <li>Search cases</li>
                        <li>Filter cases</li>
                        <li>Set a priority for each case</li>
                        <li>Add, edit, and delete suspects connected to a case</li>
                        <li>Save everything in a database</li>
                    </ul>
                </article>

                <article className="info-panel">
                    <h2>
                        Ethics
                    </h2>

                    <ul>
                        <li>Use reputable sources.</li>
                        <li>FACTS, not allegations.</li>
                        <li>Keep private info private.</li>
                        <li>Respect victims and families. always.</li>
                        <li>
                            Do not accuse people, I promise this app doesnt make you a cop.
                        </li>
                    </ul>
                </article>

                <article className="info-panel">
                    <h2>
                        Data Storage
                    </h2>

                    <p>
                        Case and suspect records are now stored in a MySQL database. The React front end sends requests to the Spring Boot
                        back end, which handles the information and saves it. This means everything stays saved even after refreshing or
                        closing the browser.
                    </p>
                </article>

                <article className="info-panel">
                    <h2>
                        Goals
                    </h2>

                    <p>
                        My main goal was to turn the original front end project into a full-stack application with an actual back end and
                        database. BreakCase can now create, read, update, and delete cases and suspects without relying on local storage.
                    </p>
                </article>

            </div>
        </>
    );
}