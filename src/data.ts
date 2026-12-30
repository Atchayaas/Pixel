export type Category='Branding'|'Web design'|'Digital product';
export interface Project{title:string;category:Category;year:string;image:string;alt:string;description:string}
export const projects:Project[]=[
{title:'Forma',category:'Branding',year:'2025',image:'/projects/forma.svg',alt:'Abstract purple and lime editorial identity for Forma',description:'A bold identity for a design-led furniture brand.'},
{title:'Stillwell',category:'Web design',year:'2025',image:'/projects/stillwell.svg',alt:'Warm minimal website concept for Stillwell',description:'An editorial digital home for slow living.'},
{title:'Offbeat',category:'Digital product',year:'2024',image:'/projects/offbeat.svg',alt:'Dark mobile music interface with orange accents',description:'A music discovery experience built for the curious.'},
{title:'Fieldwork',category:'Web design',year:'2024',image:'/projects/fieldwork.svg',alt:'Green and cream outdoor editorial website concept',description:'A digital experience for getting outside.'},
{title:'Goodkind',category:'Branding',year:'2024',image:'/projects/goodkind.svg',alt:'Pink and red typography based Goodkind brand identity',description:'A feel-good identity for everyday essentials.'},
{title:'Orbit',category:'Digital product',year:'2023',image:'/projects/orbit.svg',alt:'Blue analytics dashboard concept',description:'A clearer way for teams to see their impact.'}];
export const categories=['All','Branding','Web design','Digital product'] as const;
export function filterProjects(category:string){return category==='All'?projects:projects.filter(p=>p.category===category)}
