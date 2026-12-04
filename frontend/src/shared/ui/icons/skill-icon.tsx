import type { ComponentType, SVGProps } from "react";
import { ReactLight } from "./assets/react-light";
import { NextjsIconDark } from "./assets/nextjs-icon-dark";
import { Typescript } from "./assets/typescript";
import { Nodejs } from "./assets/nodejs";
import { Python } from "./assets/python";
import { Postgresql } from "./assets/postgresql";
import { Docker } from "./assets/docker";
import { Kubernetes } from "./assets/kubernetes";
import {
  AWSIcon,
  CeleryIcon,
  CloudflareIcon,
  CplusplusIcon,
  DigitalOceanIcon,
  FastAPIIcon,
  FirebaseIcon,
  GitHubActionsIcon,
  GrafanaIcon,
  HuggingFaceIcon,
  K6Icon,
  LangChainIcon,
  LangGraphIcon,
  MetaIcon,
  NginxIcon,
  OpenTelemetryIcon,
  PrometheusIcon,
  PyTorchIcon,
  RabbitMQIcon,
  RedisIcon,
  StripeIcon,
  YandexIcon,
} from "./assets/brands";

const icons = {
  ReactLight,
  NextjsIconDark,
  Typescript,
  Nodejs,
  Python,
  Postgresql,
  Docker,
  Kubernetes,
  AWSIcon,
  CeleryIcon,
  CloudflareIcon,
  CplusplusIcon,
  DigitalOceanIcon,
  FastAPIIcon,
  FirebaseIcon,
  GitHubActionsIcon,
  GrafanaIcon,
  HuggingFaceIcon,
  K6Icon,
  LangChainIcon,
  LangGraphIcon,
  MetaIcon,
  NginxIcon,
  OpenTelemetryIcon,
  PrometheusIcon,
  PyTorchIcon,
  RabbitMQIcon,
  RedisIcon,
  StripeIcon,
  YandexIcon,
} satisfies Record<string, ComponentType<SVGProps<SVGSVGElement>>>;

export type SkillIconName = keyof typeof icons;

type SkillIconProps = SVGProps<SVGSVGElement> & {
  name: SkillIconName;
};

export function SkillIcon({ name, ...props }: SkillIconProps) {
  const Icon = icons[name];
  return <Icon aria-hidden="true" {...props} />;
}
