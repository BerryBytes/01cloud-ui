export interface BreadcrumbModel{
    name: string,
    path: string
}

/* notification start */
export type NotificationModel = {
    id: number,
    seen: boolean
    scope: string,
    body: string,
    type: string,
    action: string,
    triggered_by_name: string,
    create_timestamp: number,
    organization_id: number,
    organization_name: string,
    project_id: number,
    project_name: string,
    application_id: number,
    application_name: string,
    environment_id: number,
    environment_name: string,
    scope_id: number
}
/* notification end */