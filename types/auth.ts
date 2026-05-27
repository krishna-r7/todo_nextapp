export interface LoginResponse {
  data: {
    token: string;
    userId:string,
    email:string
  };
}