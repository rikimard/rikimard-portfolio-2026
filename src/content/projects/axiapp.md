
| Platform | Role | Scope |
|---|---|---|
| Mobile app (iOS, Android) | Lead UI/UX Designer | User flow, UI design, component set |

## Overview

Axiapp is a B2B ecosystem by XL Axiata (managed in collaboration with Alterra) designed for retail merchants in Indonesia. I was responsible for designing the Dynamic Rewards module: a feature aimed at increasing transaction frequency through gamified sales missions.

## Problem

XL Axiata needed a way to push specific product bundles to thousands of micro-merchants (warungs and kiosks). The existing incentive system was manual and lacked transparency, leading to low merchant engagement.

The module had two goals:

- Drive daily active usage of the Axiapp platform.
- Bridge the gap between business targets and merchant motivation.

## The Core Flow

A mission asks the merchant to repeat something they already do: claim a transaction. The flow takes them from the home screen to the reward in eight steps. Steps 4 to 6 repeat until the target is met.

![Eight-step user flow from the home screen to the reward](/projects/axiapp/user-flow.webp)
*Figure 2: The main path of one mission, from start to reward.*

## Wireframes

Every mission screen answers three questions in the same order: what do I get, how far am I, and what do I do next. The wireframes show that order without color.

![Wireframes of the four mission screens](/projects/axiapp/wireframes.webp)
*Figure 3: Four key screens as wireframes, documented from the finished interface.*

## High Fidelity

The final interface keeps the same structure. Color now separates one mission from another and highlights the next action.

![The four mission screens in high fidelity](/projects/axiapp/high-fidelity.webp)
*Figure 4: The same four screens in their final design.*

## Design Decisions

### Show progress on every card

The design leans on the Goal Gradient Effect: people push harder as they get closer to a goal. Each card shows a progress bar and a plain count, such as "1 dari 10 transaksi" (1 of 10 transactions), so merchants see what is left without opening the mission.

### Make the deadline visible

A small tag shows the days remaining. It uses Loss Aversion gently: the reward is already on the card, and the tag reminds merchants that it won't stay there forever.

### One card, four states

The layout never changes. Only the button, the progress bar, and the status do, so merchants learn the card once.

![Mission card in four states](/projects/axiapp/mission-states.webp)
*Figure 5: Not started, in progress, completed, and expired.*

### Design the moments with nothing to show

A merchant may have no active missions, or none completed yet. Both cases have their own illustrated empty state instead of a blank page.

## Design System

The module runs on a small set of rules: eight colors, four text styles, four corner sizes, and a handful of components.

![Colors, typography, radius, and components](/projects/axiapp/design-system.webp)
*Figure 6: The full set used across the module. The app uses the Axiata typeface; a similar font stands in for it here.*

## The Result: A Rewarding Loop

The journey ends with a high-celebration success state. Immediate visual feedback when a mission is completed reinforces the habit of using Axiapp for every XL transaction. From there, merchants can redeem their points or go straight back to the next mission.

## Reflection

Looking back, I would raise the contrast of the smallest text. The light grey helper text and the white label on the green status both fall below the recommended 4.5:1 ratio, which matters for merchants using their phones in bright shops.
