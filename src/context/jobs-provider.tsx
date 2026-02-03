"use client";

import { createContext, ReactNode, useContext, useState, useEffect } from 'react';

interface Job {
    company: { logo: string; name: string };
    location: string;
    salary: string;
    type: string;
}

interface JobsContextType {
    favouriteJobs: Job[];
    addJobToFavourite: (job: Job) => void;
}

const JobsContext = createContext<JobsContextType | undefined>(undefined);

export const JobsProvider = ({ children }: { children: ReactNode }) => {
    const [favouriteJobs, setFavouriteJobs] = useState<Job[] | null>(null);

    useEffect(() => {
        const savedJobs = localStorage.getItem('favouriteJobs');
        setFavouriteJobs(savedJobs ? JSON.parse(savedJobs) : []);
    }, []);

    useEffect(() => {
        if (favouriteJobs !== null) {
            localStorage.setItem('favouriteJobs', JSON.stringify(favouriteJobs));
        }
    }, [favouriteJobs]);

    const addJobToFavourite = (job: Job) => {
        setFavouriteJobs((prevJobs) => {
            if (prevJobs === null) return [job];
            return [job, ...prevJobs];
        });
    };

    if (favouriteJobs === null) {
        return <div></div>;
    }

    return (
        <JobsContext.Provider value={{ favouriteJobs, addJobToFavourite }}>
            {children}
        </JobsContext.Provider>
    );
};

export function useJobsContext() {
    const context = useContext(JobsContext);

    if (!context) throw new Error('useJobsContext must be used inside JobsProvider');

    return context;
}
