export interface PromptVariant{name:string;template:string;variables:string[];version:string;created:number;}
export interface ABTrial{variantA:string;variantB:string;scoreA:number;scoreB:number;winner?:string;significant:boolean;pValue:number;}
export interface PromptRepo{name:string;variants:PromptVariant[];trials:ABTrial[];}