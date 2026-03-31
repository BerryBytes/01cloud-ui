import { UserModel } from "./Account.model";



export interface CronJobModel {
    id:                           number;
    createdat:                    Date;
    EnvironmentID:                number;
    image:                        string;
    name:                         string;
    restart_policy:               string;
    concurrent_policy:            string;
    command:                      string;
    schedule:                     string;
    starting_deadline_seconds:    number;
    failed_jobs_history_limit:    number;
    successful_job_history_limit: number;
    suspend:                      boolean;
    user:                         UserModel;
    user_id:                      number;
}

export interface CronStatus {
    id:        number;
    message:   string;
    namespace: string;
    success:   boolean;
}

export interface CronImage {
    id:         number;
    createdat:  Date;
    name:       string;
    image_name: string;
    version:    string;
    active:     boolean;
}
export interface CronJobLog {
    datetime:  Date;
    log:       string;
    namespace: string;
    owner:     string;
    podname:   string;
    status:    string;
    type:      string;
}
