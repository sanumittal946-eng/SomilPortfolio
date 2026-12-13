import pythonSvg from '../../assets/icons/Python.svg';
import cSvg from '../../assets/icons/C.svg';
import html5Svg from '../../assets/icons/HTML5.svg';
import css3Svg from '../../assets/icons/CSS3.svg';
import jsSvg from '../../assets/icons/JavaScript.svg';
import tsSvg from '../../assets/icons/TypeScript.svg';
import tensorFlowSvg from '../../assets/icons/TensorFlow.svg';
import pyTorchSvg from '../../assets/icons/PyTorch.svg';
import openCvSvg from '../../assets/icons/OpenCV.svg';
import reactSvg from '../../assets/icons/React.svg';
import nextJsSvg from '../../assets/icons/Next.js.svg';
import tailwindSvg from '../../assets/icons/Tailwind-CSS.svg';
import vsCodeSvg from '../../assets/icons/Visual-Studio-Code-(VS-Code).svg';
import gitSvg from '../../assets/icons/Git.svg';
import githubSvg from '../../assets/icons/GitHub.svg';
import flutterSvg from '../../assets/icons/Flutter.svg';
import figmaSvg from '../../assets/icons/Figma.svg';
import canvaSvg from '../../assets/icons/Canva.svg';
import postgresSvg from '../../assets/icons/PostgresSQL.svg';
import mysqlSvg from '../../assets/icons/MySQL.svg';
import viteSvg from '../../assets/icons/Vite.js.svg';
import vercelSvg from '../../assets/icons/Vercel.svg';
import acmSvg from '../../assets/icons/ACM.svg';

interface LogoProps {
  className?: string;
  size?: number;
}

function SvgIcon({
  src,
  alt,
  size = 24,
  className = '',
  invertOnDark = false,
}: {
  src: string;
  alt: string;
  size?: number;
  className?: string;
  invertOnDark?: boolean;
}) {
  return (
    <img
      src={src}
      alt={alt}
      width={size}
      height={size}
      style={{ width: size, height: size }}
      className={`object-contain select-none ${invertOnDark ? 'dark:invert' : ''} ${className}`}
      draggable={false}
    />
  );
}

export function PythonLogo({ size = 24, className = '' }: LogoProps) {
  return <SvgIcon src={pythonSvg} alt="Python" size={size} className={className} />;
}

export function CLogo({ size = 24, className = '' }: LogoProps) {
  return <SvgIcon src={cSvg} alt="C" size={size} className={className} />;
}

export function HtmlLogo({ size = 24, className = '' }: LogoProps) {
  return <SvgIcon src={html5Svg} alt="HTML5" size={size} className={className} />;
}

export function CssLogo({ size = 24, className = '' }: LogoProps) {
  return <SvgIcon src={css3Svg} alt="CSS3" size={size} className={className} />;
}

export function JsLogo({ size = 24, className = '' }: LogoProps) {
  return <SvgIcon src={jsSvg} alt="JavaScript" size={size} className={className} />;
}

export function TypeScriptLogo({ size = 24, className = '' }: LogoProps) {
  return <SvgIcon src={tsSvg} alt="TypeScript" size={size} className={className} />;
}

export function TensorFlowLogo({ size = 24, className = '' }: LogoProps) {
  return <SvgIcon src={tensorFlowSvg} alt="TensorFlow" size={size} className={className} />;
}

export function PyTorchLogo({ size = 24, className = '' }: LogoProps) {
  return <SvgIcon src={pyTorchSvg} alt="PyTorch" size={size} className={className} />;
}

export function OpenCvLogo({ size = 24, className = '' }: LogoProps) {
  return <SvgIcon src={openCvSvg} alt="OpenCV" size={size} className={className} />;
}

export function ReactLogo({ size = 24, className = '' }: LogoProps) {
  return <SvgIcon src={reactSvg} alt="React" size={size} className={className} />;
}

export function NextJsLogo({ size = 24, className = '' }: LogoProps) {
  return <SvgIcon src={nextJsSvg} alt="Next.js" size={size} className={className} invertOnDark />;
}

export function TailwindLogo({ size = 24, className = '' }: LogoProps) {
  return <SvgIcon src={tailwindSvg} alt="Tailwind CSS" size={size} className={className} />;
}

export function VsCodeLogo({ size = 24, className = '' }: LogoProps) {
  return <SvgIcon src={vsCodeSvg} alt="VS Code" size={size} className={className} />;
}

export function GitLogo({ size = 24, className = '' }: LogoProps) {
  return <SvgIcon src={gitSvg} alt="Git" size={size} className={className} />;
}

export function GitHubLogo({ size = 24, className = '' }: LogoProps) {
  return <SvgIcon src={githubSvg} alt="GitHub" size={size} className={className} invertOnDark />;
}

export function FlutterLogo({ size = 24, className = '' }: LogoProps) {
  return <SvgIcon src={flutterSvg} alt="Flutter" size={size} className={className} />;
}

export function FigmaLogo({ size = 24, className = '' }: LogoProps) {
  return <SvgIcon src={figmaSvg} alt="Figma" size={size} className={className} />;
}

export function CanvaLogo({ size = 24, className = '' }: LogoProps) {
  return <SvgIcon src={canvaSvg} alt="Canva" size={size} className={className} />;
}

export function PostgresLogo({ size = 24, className = '' }: LogoProps) {
  return <SvgIcon src={postgresSvg} alt="PostgreSQL" size={size} className={className} />;
}

export function MySqlLogo({ size = 24, className = '' }: LogoProps) {
  return <SvgIcon src={mysqlSvg} alt="MySQL" size={size} className={className} />;
}

export function ViteLogo({ size = 24, className = '' }: LogoProps) {
  return <SvgIcon src={viteSvg} alt="Vite" size={size} className={className} />;
}

export function VercelLogo({ size = 24, className = '' }: LogoProps) {
  return <SvgIcon src={vercelSvg} alt="Vercel" size={size} className={className} invertOnDark />;
}

export function AcmLogo({ size = 24, className = '' }: LogoProps) {
  return <SvgIcon src={acmSvg} alt="ACM" size={size} className={className} />;
}
