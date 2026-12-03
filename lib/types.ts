export type Status = "todo" | "applied" | "interview" | "offer";

export type Application = {
    id: string,
    company: string,
    position: string,
    status: Status,
    date: string
}