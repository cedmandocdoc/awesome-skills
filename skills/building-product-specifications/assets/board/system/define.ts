// What a *.design.ts file, a *.draft.ts file and flows.ts hold. What a screen is for and what it does stands in the specs.
import type { ComponentType } from "react";

export type Viewport = "desktop" | "tablet" | "mobile";

export interface ComponentDesign<P = any> {
  kind: "component";
  component: ComponentType<P>;
  title?: string; // defaults to the folder name
  purpose: string; // when to use it, and which of its looks
  width?: number; // for one that fills its place, such as a field: the width it usually has
  base?: Partial<P>; // props every variant shares
  variants: Record<string, Partial<P>>; // the first is the usual one
}

export interface View<P = any> {
  props?: Partial<P>; // merged over base
  note?: string; // only what neither the picture nor the specs say
}

export interface Move {
  when: string; // what starts it
  what: string; // what moves, from what to what
  value: string; // its name under `motion` in design.md
  reduced: string; // what happens for people who asked their device for less motion
}

// Its name, place and job come from the Screens table of the specs, by the name of the file.
export interface ScreenDesign<P = any> {
  kind: "screen";
  component: ComponentType<P>;
  viewports: Viewport[]; // the first is the one it is designed for
  base?: Partial<P>;
  views: Record<string, View<P>>; // in the order people meet them
  main?: string; // the view that shows best what the screen is for, when it isn't the first
  moves?: Record<string, Move>;
}

// A decision that is easier to see than to read, with the options to compare. A folder in drafts/, gone once it is decided.
export interface DraftDesign {
  kind: "draft";
  title?: string; // defaults to the folder name
  question: string;
  about?: string[]; // what it may change: "components/notice", "phone/home". Without it: the whole look
  viewports: Viewport[];
  options: Record<string, { component: ComponentType<any>; props?: Record<string, unknown>; note: string }>; // "A. As it is now" first. note: what it gives, and what it costs
}

export interface Flow {
  title: string; // the name of the user journey in the PRD
  steps: {
    to: string; // "app/screen#View", reached by a click in the step before
    text: string; // one sentence: what the person does or sees here
    use?: string; // when several controls lead there: which one
    when?: string; // no click: what happens in between
    message?: string; // the words of a notification, an e-mail or a text
  }[];
}

export const defineComponent = <P,>(component: ComponentType<P>, d: Omit<ComponentDesign<P>, "kind" | "component">): ComponentDesign<P> => ({ kind: "component", component, ...d });
export const defineScreen = <P,>(component: ComponentType<P>, d: Omit<ScreenDesign<P>, "kind" | "component">): ScreenDesign<P> => ({ kind: "screen", component, ...d });
export const defineDraft = (d: Omit<DraftDesign, "kind">): DraftDesign => ({ kind: "draft", ...d });
export const defineFlows = (flows: Flow[]) => flows;
