
| Platform | Role | Scope | Tools |
|---|---|---|---|
| Web dashboard | Product Designer & Prototyper | Flow, UI, design system, working prototype | FigCraft, React, Tailwind CSS, Claude Code |

## Overview

Citizens report emergencies and complaints through WhatsApp. An AI agent replies first: it asks for the location, answers general questions, and opens a ticket when the message is a real incident. Operators monitor everything from one dashboard and dispatch field officers.

My job was to design the operator's side of that system, and to make it real enough for stakeholders to click through.

## Problem

A chat inbox alone is a poor tool for handling incidents:

- **Everything looks the same.** A question about opening hours sits next to a report of a building on fire.
- **Status gets lost.** Once an officer is contacted, the conversation doesn't show whether anyone has left, arrived, or finished.
- **AI needs supervision.** Operators have to see what the bot is saying and take over without confusing the citizen.

## The Core Flow

I focused on one path from start to finish: an incoming report becomes a ticket, and the ticket moves through five states until it is closed.

![User flow from login to a closed ticket](/projects/call-center-ai/user-flow.webp)
*Figure 2: Eight screens covering the full journey of one report.*

## From Wireframe to High Fidelity

The inbox uses three columns: who is talking, what was said, and who they are. The wireframe view shows that this hierarchy holds up on size, position, and contrast alone, before color adds meaning.

![Inbox as a wireframe and in high fidelity](/projects/call-center-ai/wireframe-to-hifi.webp)
*Figure 3: The same inbox at two levels of fidelity. The wireframes were documented from the finished interface.*

## Design Decisions

### Separate consultations from reports

Every conversation carries a label. *Konsultasi* (consultation) means the AI is answering. *Laporan* (report) means there is a ticket and an officer is involved. Operators can scan the list and see where human action is needed.

![Inbox with labelled conversations](/projects/call-center-ai/inbox.webp)
*Figure 4: Labels, ticket codes, and status dots make the list scannable.*

### Make the AI visible, and easy to interrupt

A bar above the reply field always says who is handling the chat. One click on *Ambil alih* (take over) hands it to the operator, and the same place gives it back to the bot.

### Give the loudest color to what needs action

Unassigned, assigned, and en-route tickets use solid colors. Arrived, closed, and false-alarm tickets are muted. The eye lands on open work first.

### Keep the whole ticket in one drawer

The AI summary comes first, followed by the reporter, map, assignment, and timeline. It opens on top of the inbox, so the operator never loses the conversation.

![Ticket drawer in five states](/projects/call-center-ai/ticket-states.webp)
*Figure 5: One drawer, five states. The available actions change with the status. The map is illustrative.*

## Design System

The interface is built on 27 color tokens, each with a light and a dark value, so both themes come from the same components.

![Color tokens in light and dark](/projects/call-center-ai/tokens.webp)
*Figure 6: Color tokens. The left half is light mode, the right half is dark mode.*

![Component overview](/projects/call-center-ai/components.webp)
*Figure 7: Part of the component set: buttons, inputs, chips, ticket status, and stat cards.*

![Dashboard in light and dark mode](/projects/call-center-ai/themes.webp)
*Figure 8: The dashboard in both themes.*

## Building It with AI

Static screens can't show live data, changing states, or a bot replying in real time. So I built the prototype in code with **React, Vite, and Tailwind CSS**, using **Claude Code** as my coding assistant.

I directed the structure, states, and visual rules. Claude Code helped write components and state logic and debug issues along the way. Changing a decision meant changing the product itself, not redrawing a set of screens.

## Outcome

- **Stakeholders tested a working product.** They clicked through a real web application instead of imagining behavior from static screens.
- **One complete flow, documented.** Eight screens, in wireframe, light, and dark.
- **A reusable foundation.** Shared tokens and components that new pages can build on.

## Reflection

Designing for AI was mostly about designing trust: showing what the bot is doing, and making it easy to step in. With more time, I would run task-based tests with operators under time pressure, and measure how quickly they spot an unassigned critical ticket.
