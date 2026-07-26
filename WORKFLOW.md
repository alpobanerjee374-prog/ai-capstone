# AI Workflow Comparison

## Overview

In this assignment, I implemented the same account settings form twice using AI assistance. The goal was to compare the results of a vague prompt with a detailed prompt and understand how prompt quality affects the final implementation.

## Round One

For the first implementation, I used the prompt:

> "Build a settings form."

The AI generated a functional settings form with basic fields, a clean layout, and responsive styling. However, the implementation relied on assumptions because the prompt did not specify validation rules, accessibility requirements, or expected behavior. As a result, the generated solution required more manual review to determine whether important features were missing.

## Round Two

For the second implementation, I started a fresh AI session and used a detailed prompt with clear requirements, including file references, validation rules, accessibility expectations, responsive design, and a verification step. The generated form included password and confirm password fields, inline validation messages, disabled submission until the form became valid, and improved overall structure.

## Comparison

The detailed prompt produced a significantly better result. Round Two contained stronger validation, clearer requirements, better accessibility, and required less manual correction. Round One produced a usable interface but left many implementation decisions to the AI.

During review, I noticed a minor UI issue where the header and subtitle alignment needed adjustment. I corrected the CSS manually before finalizing the implementation. This reinforced the importance of reviewing AI-generated code instead of accepting it without verification.

## Conclusion

This exercise demonstrated that AI performs much better when provided with clear requirements and verification steps. Although writing a detailed prompt required more effort initially, it reduced debugging and review time. Going forward, I will use structured prompts, verify AI-generated code, and perform manual reviews before committing changes.