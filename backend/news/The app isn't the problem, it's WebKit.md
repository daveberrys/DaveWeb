# The app isn't the problem, it's WebKit.
**Date**: 19th December 2026

---

Have you ever experienced that webkit apps are really slow and laggy? Have you ever noticed them rendering in your CPU? If you just knew, then congrats! You in the percentage of people just realizing that WebKit is rendering in your CPU instead of your GPU. Here's how to fix it step by step.

## Why does it render in the CPU?
Now, I'm not a scientific nerd about how computers work (yet), but what I do know is that whenever you're running something containerized or something that's missing variables, it would just always default back to your CPU. Which can cause a lot of performance, and stability problem.

## How do I fix it?
For now, the solution I found is to set the renderer to `X11`. You will need to go to your shell's environment file, and for this case, lets say `.bashrc`. Go inside, and type out this exact command;

```bash
export GDK_BACKEND=x11
```

<blockquote class="note">
    <span class="big">Note</span>
    <span>If you use something like zsh, fish or nushell, please figure it out yourself.</span>
</blockquote>

This will render the app in `x11`. If you're in wayland, get the `xwayland-satellite` package in your distro. I don't know what distro you have, so find it your own.

If you don't like `x11` renderer, well I got nothing for you. This is the only solution I found running the app smoothly without any lags and breaking stabilization. This will do for now. If you found a way, then contact me via email or discord. I'll be happy to update this and credit you.