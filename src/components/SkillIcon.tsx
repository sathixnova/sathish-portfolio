import {
  siAndroidstudio,
  siC,
  siCss,
  siDotnet,
  siEclipseide,
  siFirebase,
  siGit,
  siGithub,
  siHtml5,
  siIntellijidea,
  siJavascript,
  siJetpackcompose,
  siKotlin,
  siMysql,
  siPostman,
  siPrimevue,
  siPycharm,
  siPython,
  siSwagger,
  siTypescript,
  siVuedotjs,
} from "simple-icons";

interface SkillIconProps {
  skill: string;
  className?: string;
}

function SimpleIconSvg({
  path,
  color,
  title,
  className = "w-7 h-7",
}: {
  path: string;
  color: string;
  title: string;
  className?: string;
}) {
  return (
    <svg
      role="img"
      aria-label={title}
      viewBox="0 0 24 24"
      className={className}
      fill={color}
    >
      <path d={path} />
    </svg>
  );
}

export default function SkillIcon({
  skill,
  className = "w-7 h-7",
}: SkillIconProps) {
  switch (skill) {
    case "C":
      return <SimpleIconSvg path={siC.path} color="#00599C" title="C" className={className} />;

    case "Java":
      return (
        <svg role="img" aria-label="Java" viewBox="0 0 24 24" className={className} fill="none">
          <path d="M8.85 17.5s-.85.5.6.66c1.76.2 2.66.17 4.6-.2.05 0 .51.32 1.22.6-4.34 1.86-9.82-.1-6.42-1.06Z" fill="#5382A1" />
          <path d="M8.32 15.08s-.95.7.5.85c1.89.2 3.38.21 5.97-.28 0 0 .35.35.9.55-5.22 1.53-11.03.12-7.37-1.12Z" fill="#5382A1" />
          <path d="M13.15 11.45c1.08 1.24-.28 2.36-.28 2.36s2.74-1.42 1.48-3.19c-1.17-1.65-2.08-2.47 2.8-5.3 0 0-7.66 1.91-4 6.13Z" fill="#E76F00" />
          <path d="M18.57 18.23s.63.52-.69.92c-2.51.76-10.45.99-12.66.03-.79-.34.69-.82 1.16-.92.49-.1.77-.08.77-.08-.88-.62-5.7 1.22-2.45 1.75 8.88 1.44 16.18-.65 13.87-1.7Z" fill="#5382A1" />
        </svg>
      );

    case "Python":
      return <SimpleIconSvg path={siPython.path} color={`#${siPython.hex}`} title="Python" className={className} />;

    case "C#":
      return (
        <svg role="img" aria-label="C#" viewBox="0 0 24 24" className={className} fill="none">
          <path d="M12 2L20.66 7V17L12 22L3.34 17V7L12 2Z" fill="#512BD4" />
          <text x="6.5" y="15" fontSize="8.5" fontWeight="700" fontFamily="sans-serif" fill="#ffffff">C#</text>
        </svg>
      );

    case "Kotlin":
      return <SimpleIconSvg path={siKotlin.path} color={`#${siKotlin.hex}`} title="Kotlin" className={className} />;

    case "JavaScript":
      return <SimpleIconSvg path={siJavascript.path} color={`#${siJavascript.hex}`} title="JavaScript" className={className} />;

    case "TypeScript":
      return <SimpleIconSvg path={siTypescript.path} color={`#${siTypescript.hex}`} title="TypeScript" className={className} />;

    case "HTML":
      return <SimpleIconSvg path={siHtml5.path} color={`#${siHtml5.hex}`} title="HTML" className={className} />;

    case "CSS":
      return <SimpleIconSvg path={siCss.path} color={`#${siCss.hex}`} title="CSS" className={className} />;

    case "Vue.js":
    case "Vue 3":
      return <SimpleIconSvg path={siVuedotjs.path} color={`#${siVuedotjs.hex}`} title={skill} className={className} />;

    case "PrimeVue":
      return <SimpleIconSvg path={siPrimevue.path} color={`#${siPrimevue.hex}`} title="PrimeVue" className={className} />;

    case "Jetpack Compose":
      return <SimpleIconSvg path={siJetpackcompose.path} color={`#${siJetpackcompose.hex}`} title="Jetpack Compose" className={className} />;

    case "ASP.NET Core Web API":
    case "ADO.NET":
    case "Entity Framework Core":
    case "REST APIs":
      return <SimpleIconSvg path={siDotnet.path} color={`#${siDotnet.hex}`} title={skill} className={className} />;

    case "MySQL":
      return <SimpleIconSvg path={siMysql.path} color={`#${siMysql.hex}`} title="MySQL" className={className} />;

    case "SQL Server":
      return (
        <svg role="img" aria-label="SQL Server" viewBox="0 0 24 24" className={className} fill="none" stroke="#CC2927" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="12" cy="5.5" rx="7" ry="2.5" />
          <path d="M5 5.5v6c0 1.38 3.13 2.5 7 2.5s7-1.12 7-2.5v-6" />
          <path d="M5 11.5v6c0 1.38 3.13 2.5 7 2.5s7-1.12 7-2.5v-6" />
        </svg>
      );

    case "Firebase Authentication":
    case "Cloud Firestore":
      return <SimpleIconSvg path={siFirebase.path} color={`#${siFirebase.hex}`} title={skill} className={className} />;

    case "Git":
      return <SimpleIconSvg path={siGit.path} color={`#${siGit.hex}`} title="Git" className={className} />;

    case "GitHub":
      return <SimpleIconSvg path={siGithub.path} color={`#${siGithub.hex}`} title="GitHub" className={className} />;

    case "Swagger":
      return <SimpleIconSvg path={siSwagger.path} color={`#${siSwagger.hex}`} title="Swagger" className={className} />;

    case "Postman":
      return <SimpleIconSvg path={siPostman.path} color={`#${siPostman.hex}`} title="Postman" className={className} />;

    case "Android Studio":
      return <SimpleIconSvg path={siAndroidstudio.path} color={`#${siAndroidstudio.hex}`} title="Android Studio" className={className} />;

    case "VS Code":
      return (
        <svg role="img" aria-label="VS Code" viewBox="0 0 24 24" className={className} fill="none">
          <path d="M17.5 2.5L21 4.2v15.6l-3.5 1.7-8.2-7.5-4.3 3.3-2-1.1V7.8l2-1.1 4.3 3.3 8.2-7.5Z" fill="#007ACC" />
        </svg>
      );

    case "IntelliJ IDEA":
      return <SimpleIconSvg path={siIntellijidea.path} color={`#${siIntellijidea.hex}`} title="IntelliJ IDEA" className={className} />;

    case "PyCharm":
      return <SimpleIconSvg path={siPycharm.path} color={`#${siPycharm.hex}`} title="PyCharm" className={className} />;

    case "Eclipse":
      return <SimpleIconSvg path={siEclipseide.path} color={`#${siEclipseide.hex}`} title="Eclipse" className={className} />;

    default:
      return (
        <svg role="img" aria-label={skill} viewBox="0 0 24 24" className={className} fill="none" stroke="#0a0a0a" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <path d="M9 12h6M12 9v6" />
        </svg>
      );
  }
}
