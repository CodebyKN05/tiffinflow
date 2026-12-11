# Annapurna Tiffins Dashboard Product Requirements

**Status:** Draft for review  
**Date:** 12 December 2026  
**Product:** Annapurna Tiffins dashboard

## 1. Overview

Build a working Next.js frontend that gives a tiffin-service operator an overview of customers and lets them open a customer detail page. The initial version will use sample data and will be reviewed and committed to version control.

The source screenshot explicitly calls for a Next.js app, a dashboard with cards and a list, a customer detail page, sample data, review, and a commit. The specific fields and behaviors below are proposed for review because the screenshot does not define them.

## 2. Problem and goal

A tiffin operator needs a simple place to see a summary of the service and find the details of individual customers. The goal of this prototype is to demonstrate that workflow using a clear, usable interface and consistent sample data.

## 3. Users and primary workflow

**Primary user:** An Annapurna Tiffins owner or operations team member.

1. Open the dashboard and scan summary cards.
2. Browse or search the customer list.
3. Select a customer to view their details and meal plan.
4. Return to the dashboard to inspect another customer.

## 4. Scope

### In scope

- A responsive Next.js frontend with a dashboard and customer detail pages.
- Locally defined, fictional sample customer and subscription data.
- Summary cards and a customer list based on the same sample data.
- Navigation from each customer to their detail page and back.
- Search and status filtering for the customer list as proposed usability improvements.
- A review checklist and a local version-control commit once implementation is approved.

### Out of scope for the initial prototype

- A backend, database, authentication, or real customer data.
- Adding, editing, or deleting customers; changing subscription status.
- Payment processing, delivery tracking, notifications, and production deployment.
- Live reporting, external integrations, and multi-user access controls.

## 5. Functional requirements

### Dashboard

**FR1.** Show the Annapurna Tiffins name and a clear dashboard heading.

**FR2.** Display summary cards calculated from the sample dataset. Proposed cards: total customers, active customers, and active meal subscriptions. Definitions must be visible or clear from their labels. Any financial metric should only be shown if its period and calculation are unambiguous.

**FR3.** Show a customer list with name, area, plan, meal preference, and subscription status. Each row must provide a way to open that customer's detail page.

**FR4.** Let the user search by customer name or area and filter by status. Show a useful empty state when no records match, and allow the user to clear the search or filter.

**FR5.** Clearly identify the dashboard data as sample data.

### Customer detail page

**FR6.** Display the selected customer's name, status, contact information, delivery area or address, plan, meal preference, and delivery days where available. Show a placeholder such as “Not provided” for missing fields.

**FR7.** Provide a clear link back to the dashboard. An unknown customer URL must show a friendly not-found state.

### Data consistency

**FR8.** Use one shared sample dataset for the list, cards, and detail pages. Summary values must match the records shown, and each customer must have a stable unique identifier.

## 6. Sample data proposal

Include at least six fictional customers with varied areas, meal plans, and active or paused statuses. A customer record may contain an ID, name, phone number, address, area, plan name, meal preference, delivery days, status, and optional notes. Clearly fictional data should be used throughout; do not use actual customer information.

## 7. User experience and accessibility

- Use a warm, simple visual style appropriate to a home-style food service, with clear headings and readable cards and lists.
- Support desktop and mobile screen widths without clipped content or horizontal page overflow. A table may scroll within its own container on small screens.
- Use semantic headings, links, buttons, and form labels. Support keyboard navigation, visible focus states, and sufficient text contrast.
- Do not rely on color alone to communicate status. Show status text as well.

## 8. Technical requirements

- Use Next.js and a standard local development workflow documented in a README.
- Keep sample data and display logic organized so records and metrics can be changed without rewriting page layouts.
- Provide instructions to install dependencies, run the app, and run the production build.
- Keep the prototype self-contained; no credentials or external service configuration should be required to view sample data.

## 9. Acceptance criteria

1. The app starts locally using the documented commands and the production build completes successfully.
2. The dashboard renders summary cards and a list of at least six fictional customers. Card values agree with the underlying dataset.
3. Searching and status filtering update the visible list; no matches produce an understandable empty state.
4. Selecting any listed customer opens the matching detail page, and the user can return to the dashboard.
5. An invalid customer URL shows a not-found state without exposing an application error.
6. Dashboard and detail pages remain usable at desktop and mobile widths and with keyboard navigation.
7. The interface identifies the content as sample data; no real customer information is included.
8. The code is reviewed against this checklist, and the finished work is committed to version control.

## 10. Review checklist

- Confirm the requested scope and proposed fields before implementation.
- Check all summary calculations against the sample records.
- Exercise search, filters, customer links, return navigation, empty states, and invalid URLs.
- Check responsive layouts, keyboard focus, labels, and status readability.
- Run the documented production build and resolve errors.
- Review the final changes and commit with a descriptive message.

## 11. Open decisions

1. Which summary cards and exact business definitions should appear on the dashboard?
2. Which customer and subscription fields are essential for the first version?
3. Should search and status filtering be included in the initial prototype?
4. Is there an existing brand style, logo, or reference design to follow?
5. Is any functionality beyond a sample-data frontend required in a later phase?

## 12. Source

Based on the supplied screenshot titled “Today’s lab: vibe-code a tiffin dashboard.” The screenshot specifies an Annapurna Tiffins dashboard with sample data and a working, reviewed, committed Next.js frontend; other details in this document are proposed for review.
