export interface IcommitMessage {
  SHA: string;
  Message: string;
  Author: string;
  Time: string;
}

export interface IrepositoryImage {
  Name: string;
  Repository: string;
  Tag: string;
  CommitMessage: IcommitMessage;
}

export interface Idata {
  author: string;
  created_at: string;
  repository_name: string;
  repository_tag: string;
}
