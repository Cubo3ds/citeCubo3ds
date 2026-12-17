import { Injectable, signal } from '@angular/core';
import { HeaderCvInterface } from '../interfaces/headerCv.interface';
import { ExperienciaCvInterface } from '../interfaces/experienciaCv.interface';
import { EducationCvInterface } from '../interfaces/educationCv.interface';
import { HabilidadesCvInterface } from '../interfaces/habilidadesCv.interface';
import { SkillDeveloperCvInterface } from '../interfaces/skillDeveloperCv.interface';
import { ComplementsCvInterface } from '../interfaces/complementsCv.interface';

@Injectable({
  providedIn: 'root'
})
export class CvServicesService {

  headerInfo = signal<HeaderCvInterface>({
    img:'imgs/josejuan.jpg',
    nombre:'José Juan García Carrizosa',
    puesto:'Desarrollador Full Stack (.NET / Angular)',
    level:'principiante',
    conctactos:{
      email:'jose.juan.garcia011@gmail.com',
      phone:5547949984,
      other:'https://github.com/Cubo3ds'
    }
  });

  experienciaCv = signal<ExperienciaCvInterface[]>([
    {
      id: 2,
      puesto: 'Desarrollador de Proyectos Full Stack',
      namEmpresa: 'Servicio de Administración Tributaria (SAT)',
      address: 'Ciudad de México, CDMX',
      description:
        'Desarrollo, mantenimiento y evolución de aplicaciones web empresariales y sistemas internos utilizando C# (.NET), Angular, TypeScript y JavaScript. Diseño de arquitectura de datos, optimización de consultas y administración de bases de datos relacionales en SQL Server para sistemas de alta disponibilidad.',
      fechaIni: new Date(2019, 5, 1),
      fechaEnd: new Date(),
    },
    {
      id: 1,
      puesto: 'Desarrollador de Tecnologías',
      namEmpresa: 'AGO Sistemas y Tecnologías',
      address: 'Ciudad de México, CDMX',
      description:
        'Desarrollo e implementación de soluciones IVR utilizando Avaya Orchestration Designer y Java (Maven) bajo metodología ágil Scrum. Integración de servicios cognitivos y APIs externas como Dialogflow e IBM Watson para automatización de atención.',
      fechaIni: new Date(2018, 10, 1),
      fechaEnd: new Date(2019, 5, 1),
    },
  ]);


  educationData = signal<EducationCvInterface[]>([
    {
      id: 1,
      nivel: 'Ingeniería en Sistemas Computacionales',
      escuela: 'Instituto Tecnológico de Milpa Alta (TecNM)',
      fechaIni: new Date(2014, 7, 1),
      fechaEnd: new Date(2019, 11, 1),
      address: 'Ciudad de México, CDMX',
      description:
        'Especialización en desarrollo de software y entornos web. Sólida formación en arquitectura de programación, diseño de bases de datos relacionales e infraestructura. Participación destacada en evento local de innovación tecnológica con el desarrollo de una aplicación móvil multiplataforma en Ionic.',
    },
  ]);
  

  habilidadesData = signal<HabilidadesCvInterface[]>([
    {
      id: 1,
      habilidad: 'Resolución analítica de problemas',
      numeroEstrellas: 5,
    },
    {
      id: 2,
      habilidad: 'Trabajo colaborativo bajo metodologías ágiles',
      numeroEstrellas: 5,
    },
    {
      id: 3,
      habilidad: 'Compromiso y orientación a resultados',
      numeroEstrellas: 5,
    },
    {
      id: 4,
      habilidad: 'Constancia y aprendizaje autónomo',
      numeroEstrellas: 5,
    },
    {
      id: 5,
      habilidad: 'Pensamiento creativo y mejora continua',
      numeroEstrellas: 5,
    },
  ]);
  

  descriptionPerfilCv = signal('Ingeniero en Sistemas Computacionales con más de 6 años de experiencia en el desarrollo, mantenimiento y optimización de aplicaciones web empresariales. Especializado en el ecosistema .NET (C#), Angular, TypeScript, JavaScript y bases de datos SQL Server. Enfocado en construir soluciones escalables, seguras y de alto rendimiento bajo metodologías ágiles, con sólida capacidad de aprendizaje continuo y adaptación tecnológica.');

  dataShillDeveloperCv = signal<SkillDeveloperCvInterface[]>([
    {
      nameSkill: 'Backend & Frameworks',
      skill: [
        { name: '.NET / .NET Core', porcentaje: '' },
        { name: 'C#', porcentaje: '' },
        { name: 'PHP', porcentaje: '' },
        { name: 'Java (Maven)', porcentaje: '' },
        { name: 'REST APIs', porcentaje: '' },
      ],
    },
    {
      nameSkill: 'Frontend & Móvil',
      skill: [
        { name: 'Angular', porcentaje: '' },
        { name: 'TypeScript', porcentaje: '' },
        { name: 'JavaScript (ES6+)', porcentaje: '' },
        { name: 'HTML5 & CSS3', porcentaje: '' },
        { name: 'Tailwind CSS', porcentaje: '' },
        { name: 'Ionic', porcentaje: '' },
      ],
    },
    {
      nameSkill: 'Bases de Datos & Herramientas',
      skill: [
        { name: 'SQL Server', porcentaje: '' },
        { name: 'T-SQL', porcentaje: '' },
        { name: 'Git & GitHub', porcentaje: '' },
        { name: 'Scrum / Ágil', porcentaje: '' },
        { name: 'Python', porcentaje: '' },
      ],
    },
  ]);
  


  dataComplements = signal<ComplementsCvInterface[]>([
    {
      nameComplemento: 'Idiomas',
      complemento: [
        { name: 'Español (Nativo)' },
        { name: 'Inglés (Básico · Lectura técnica)' },
      ],
    },
    {
      nameComplemento: 'Intereses & Pasatiempos',
      complemento: [
        { name: 'Calistenia y entrenamiento físico' },
        { name: 'Cursos y actualización tecnológica' },
        { name: 'Videojuegos' },
      ],
    },
  ]);
  
  constructor() {}

}
