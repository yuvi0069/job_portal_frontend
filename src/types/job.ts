import type { MapLocationProps } from 'src/components/map';

import type { IDateValue } from './common';
import type { ISocialLinks } from './socials';

// ----------------------------------------------------------------------

export type IJobByCompanyProps = {
  company_name: string,
  company_logo: string,
  client_user_uuid: string,
  total_jobs: string
};

export type IJobByCategoryProps = {
  id: string;
  name: string;
  icon: string;
  totalJobs: number;
};

export type IJobByCountryProps = {
  id: string;
  location: string;
  coverUrl: string;
  totalJobs: number;
};

export type IJobProps = {
  id: string;
  jobs: [];
  type: string;
  slug: string;
  level: string;
  urgent: boolean;
  content: string;
  category: string;
  location: string;
  skills: string[];
  totalViews: number;
  benefits: string[];
  favorited: boolean;
  deadline: IDateValue;
  createdAt: IDateValue;
  languages: string[];
  salary: string | number;
  shareLinks: ISocialLinks;
  experience: string | number;
  locationMap: MapLocationProps[];
  company: {
    name: string;
    logo: string;
  };
};

// export type IJobProps = {
//   id: string;
//   job_type: string;
//   slug: string;
//   job_level: string;
//   urgent: boolean;
//   content: string;
//   category: string;
//   state: string;
//   city: string;
//   skills: string[];
//   totalViews: number;
//   benefits: string[];
//   favorited: boolean;
//   deadline: IDateValue;
//   created_date: IDateValue;
//   languages: string[];
//   min_salary: string | number;
//   max_salary: string | number;
//   shareLinks: ISocialLinks;
//   experience: string | number;
//   locationMap: MapLocationProps[];
//   job_title: string;
//   company: {
//     name: string;
//     logo: string;
//   };
// };

export type IJobFiltersProps = {
  type: string|null;
  level: string | null;
  salary: number[];
  benefits: string[];
  keyword: string | null;
  location: string | null;
  categories: string | null;
};
