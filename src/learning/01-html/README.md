# Lesson 01 – HTML Foundations

## What is HTML?

HTML (HyperText Markup Language) defines the structure and meaning of content on a webpage. It uses elements and tags to organise content so browsers and assistive technologies can understand it.

## Key concepts

### 1. HTML document structure

- `<!doctype html>` tells the browser to use modern HTML.
- `<html lang="en">` is the root element and declares the page language.
- `<head>` contains metadata and the browser tab title.
- `<body>` contains the content displayed on the page.
- `<meta charset="UTF-8">` sets the character encoding.
- The viewport meta tag helps pages display correctly on mobile devices.

### 2. Semantic HTML

Semantic elements describe the purpose of content, rather than just how it looks.

| Element        | Purpose                                             |
| -------------- | --------------------------------------------------- |
| `<header>`     | Introductory content or page header                 |
| `<nav>`        | Navigation links                                    |
| `<main>`       | Main content of the page                            |
| `<section>`    | Groups related content                              |
| `<article>`    | Self-contained content that can stand independently |
| `<footer>`     | Footer information                                  |
| `<figure>`     | Groups media with related content                   |
| `<figcaption>` | Provides a caption for a figure                     |

### 3. Headings and hierarchy

- `<h1>` is the main page heading.
- `<h2>` introduces major sections.
- `<h3>` introduces subsections or individual content items.
- Use headings to create a logical content hierarchy, not just to change text size.

### 4. Links and navigation

- `<a href="...">` creates a link.
- A URL such as `/overview` navigates to another route or page.
- A fragment link such as `#recent-adventures` jumps to an element with a matching `id`.
- IDs should be unique within a page.

### 5. Images and accessibility

- `<img>` displays an image.
- `src` specifies the image location.
- `alt` provides a text alternative describing the image.
- Use `alt=""` for purely decorative images that don't add meaningful information.

### 6. Lists

- `<ul>` creates an unordered (bulleted) list.
- `<ol>` creates an ordered (numbered) list.
- `<li>` represents an individual list item.

### 7. HTML attributes

Attributes provide additional information or configure an element.

Examples:

- `href` – link destination.
- `src` – image source.
- `alt` – alternative image description.
- `id` – unique identifier for an element.
- `lang` – language declaration.

## Further Reading & Resources

### HTML reference guides

- [W3Schools – HTML Tag Reference](https://www.w3schools.com/tags/) – Quick reference for HTML tags, attributes and examples.
- [MDN – HTML Elements Reference](https://developer.mozilla.org/en-US/docs/Web/HTML/Element) – Detailed reference for HTML elements, including usage and browser support.
- [MDN – HTML Introduction](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content) – Learn how to structure web content.

### Semantic HTML & accessibility

- [MDN – HTML Semantics](https://developer.mozilla.org/en-US/docs/Glossary/Semantics#semantics_in_html) – Understand why semantic elements matter.
- [W3C WAI – Images Tutorial](https://www.w3.org/WAI/tutorials/images/) – Learn how to write useful image alternatives.
- [W3C WAI – Page Structure](https://www.w3.org/WAI/tutorials/page-structure/) – Guidance on headings, regions and page organisation.

### How to use these resources

You don't need to read everything from start to finish.

Use W3Schools for a quick reminder, MDN for deeper explanations and examples, and W3C WAI when you want to understand accessibility best practices.

## Practical exercise

Built a simple Peak & Pixel adventure journal containing:

- A semantic page structure.
- Navigation links and section anchors.
- Adventure articles.
- Featured photography with alternative text and a caption.
- An activities list.

## Key takeaway

HTML is about **structure and meaning**. CSS controls presentation, while JavaScript adds behaviour and interactivity.

## Questions to test your understanding

1. What's the difference between `<section>` and `<article>`?
2. What's the difference between `<head>` and `<header>`?
3. How does a link using `#some-id` work?
4. Why is meaningful `alt` text important?
5. Why should we use semantic HTML instead of using `<div>` for everything?
