export interface Pais {
    name: {
        common: string;
    }
    capital: string[];
    population: number;
    flags:{
        png: string;
        svg: string;
    }
}