import { JobCard } from "./JobCard"


export function JobsListing({jobs}){
    return (
        <div className="jobs-listing">
            {jobs.length === 0 ? (
                <div><p style={{padding: '2rem', textWrap: 'balance'}}>No hay trabajos disponibles</p></div>
            ) : (
                jobs.map(job => (<JobCard key={job.id} job={job}/>))
            )}
        </div>
    )
}