---
version: alpha
name: <Product>
description: <The look in one line>
colors:
  primary: "<main text or main brand color>"
  on-primary: "<text on primary>"
  surface: "<page background>"
  on-surface: "<text on the page>"
  error: "<color>"
typography:
  headline-lg: { fontFamily: "<font>", fontSize: <px>, fontWeight: <number>, lineHeight: <number>, letterSpacing: <em> }
  body-md: { fontFamily: "<font>", fontSize: <px>, fontWeight: <number>, lineHeight: <number> }
rounded:
  md: <px>
spacing:
  gutter: <px>
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
---

# <Product>

<Add the names the design needs. Leave out a section only when it has nothing to say. Remove these lines.>

## Overview

<What it is and for whom. How it should feel. What the user chose, and why.>

## Colors

<What each color is for, and what it is never used for.>

## Typography

<Which font does what, and why these.>

## Layout

<Widths, columns, spacing rhythm, and what changes between the sizes.>

## Elevation & Depth

<How layers are told apart: lines, tones or shadows, with their values.>

## Shapes

<Corners and other shapes.>

## Motion & Micro-interaction

<What the user asked to move, with values under `motion` above. Otherwise: "Nothing moves. Add no animation.">

## Voice & Content Strategy

<How the product speaks, its own names for things, and how numbers, dates and times are written.>

## Controls

<Any control: pointed at, reached with the keyboard, pressed, closed.>

## Do's and Don'ts

<Only what a builder would get wrong without it.>
