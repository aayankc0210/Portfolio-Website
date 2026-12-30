import { cn } from "@/lib/utils"
import { useEffect, useRef } from "react"

interface MatrixRainProps {
    className?: string
    variant?: "default" | "cyan" | "rainbow"
    width?: number
    height?: number
    fontSize?: number
    wordFontSize?: number
    speed?: number
    wordSpeedFactor?: number
    maxActiveWords?: number
    fixedColor?: string
    headColor?: string
    wordColor?: string
    rareWordColor?: string
    rareWordChance?: number
    ultraRareWords?: Array<string>
    ultraRareWordColor?: string
    ultraRareWordChance?: number
    maxActiveUltraWords?: number
    words?: Array<string>
    transparent?: boolean
}

type WordTier = "normal" | "rare" | "ultra"

interface ActiveWord {
    text: string
    index: number
    progress: number
    tier: WordTier
}

export function MatrixRain({
    className,
    variant = "default",
    width,
    height,
    fontSize = 16,
    wordFontSize,
    speed = 50,
    wordSpeedFactor = 0.4,
    maxActiveWords = 2,
    fixedColor,
    headColor,
    wordColor,
    rareWordColor,
    rareWordChance = 0.18,
    ultraRareWords,
    ultraRareWordColor,
    ultraRareWordChance = 0.07,
    maxActiveUltraWords = 1,
    words,
    transparent = false,
}: MatrixRainProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null)

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) {return}

        const ctx = canvas.getContext("2d")
        if (!ctx) {return}

        // Cap DPR at 2 to keep glyphs crisp on Retina displays without quadrupling canvas fill cost.
        const dpr = Math.min(window.devicePixelRatio || 1, 2)
        const activeWordSize = wordFontSize ?? fontSize + 5
        let logicalWidth = width || canvas.offsetWidth
        let logicalHeight = height || canvas.offsetHeight
        let columns = Math.max(1, Math.floor(logicalWidth / fontSize))
        let drops = Array.from({ length: columns }, () =>
            Math.floor(Math.random() * -(logicalHeight / fontSize))
        )
        let activeWords: Array<ActiveWord | null> = Array.from(
            { length: columns },
            () => null
        )

        const applySize = () => {
            logicalWidth = width || canvas.offsetWidth
            logicalHeight = height || canvas.offsetHeight
            canvas.width = Math.floor(logicalWidth * dpr)
            canvas.height = Math.floor(logicalHeight * dpr)
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

            const nextColumns = Math.max(1, Math.floor(logicalWidth / fontSize))
            if (nextColumns !== columns) {
                const nextDrops = Array.from({ length: nextColumns }, (_, i) =>
                    i < drops.length
                        ? drops[i]
                        : Math.floor(Math.random() * -(logicalHeight / fontSize))
                )
                const nextWords = Array.from({ length: nextColumns }, (_, i) =>
                    i < activeWords.length ? activeWords[i] : null
                )
                columns = nextColumns
                drops = nextDrops
                activeWords = nextWords
            }
        }

        applySize()

        const resizeObserver = new ResizeObserver(() => {
            if (!width && !height) {
                applySize()
            }
        })
        resizeObserver.observe(canvas)

        // Character set: Katakana + Numbers
        const chars = "ｦｧｨｩｪｫｬｭｮｯｰｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ1234567890"
        const wordList = words?.filter((w) => w.length > 0) ?? []
        const ultraWordList = ultraRareWords?.filter((w) => w.length > 0) ?? []

        let isDark = document.documentElement.classList.contains("dark")

        if (!transparent) {
            const bg = isDark ? "#000000" : "#ffffff"
            ctx.fillStyle = bg
            ctx.fillRect(0, 0, logicalWidth, logicalHeight)
        }

        const draw = () => {
            const currentIsDark = document.documentElement.classList.contains("dark")

            if (currentIsDark !== isDark) {
                isDark = currentIsDark
                if (!transparent) {
                    ctx.fillStyle = isDark ? "#000000" : "#ffffff"
                    ctx.fillRect(0, 0, logicalWidth, logicalHeight)
                }
            }

            if (transparent) {
                // Erase previous frame incrementally via destination-out so the underlying page background stays visible.
                ctx.globalCompositeOperation = "destination-out"
                ctx.fillStyle = "rgba(0, 0, 0, 0.06)"
                ctx.fillRect(0, 0, logicalWidth, logicalHeight)
                ctx.globalCompositeOperation = "source-over"
            } else {
                ctx.fillStyle = isDark ? "rgba(0, 0, 0, 0.06)" : "rgba(255, 255, 255, 0.06)"
                ctx.fillRect(0, 0, logicalWidth, logicalHeight)
            }

            let activeWordCount = activeWords.reduce((count, w) => (w ? count + 1 : count), 0)
            let activeUltraCount = activeWords.reduce(
                (count, w) => (w && w.tier === "ultra" ? count + 1 : count),
                0
            )

            for (let i = 0; i < drops.length; i++) {
                const x = i * fontSize
                const currentWord = activeWords[i]

                if (currentWord) {
                    // Accumulate fractional steps so phrases fall slower than normal rain without altering the main interval.
                    currentWord.progress += wordSpeedFactor
                    if (currentWord.progress >= 1) {
                        currentWord.progress -= 1
                        const y = drops[i] * fontSize
                        const text = currentWord.text[currentWord.index] ?? ""

                        if (y > 0 && text !== " ") {
                            ctx.save()
                            ctx.font = `700 ${activeWordSize}px 'JetBrains Mono', monospace`
                            if (currentWord.tier === "ultra" && ultraRareWordColor) {
                                ctx.fillStyle = ultraRareWordColor
                                ctx.shadowColor = "rgba(225, 29, 72, 0.5)"
                            } else if (currentWord.tier === "rare" && rareWordColor) {
                                ctx.fillStyle = rareWordColor
                                ctx.shadowColor = "rgba(59, 130, 246, 0.45)"
                            } else {
                                ctx.fillStyle = wordColor ?? "#FFFFFF"
                                ctx.shadowColor = "rgba(255, 255, 255, 0.4)"
                            }
                            ctx.shadowBlur = 4
                            ctx.fillText(text, x, y)
                            ctx.restore()
                        }

                        currentWord.index++
                        drops[i]++

                        if (currentWord.index >= currentWord.text.length) {
                            if (currentWord.tier === "ultra") {
                                activeUltraCount--
                            }
                            activeWords[i] = null
                            activeWordCount--
                        }
                    }

                    if (drops[i] * fontSize > logicalHeight && Math.random() > 0.975) {
                        drops[i] = 0
                        activeWords[i] = null
                    }
                    continue
                }

                const y = drops[i] * fontSize

                if (y > 0) {
                    // Scarce phrase spawning (strictly capped at maxActiveWords) in upper 35% of screen
                    if (
                        (wordList.length > 0 || ultraWordList.length > 0) &&
                        activeWordCount < maxActiveWords &&
                        y < logicalHeight * 0.35 &&
                        Math.random() < 0.008
                    ) {
                        const roll = Math.random()
                        let chosen = ""
                        let tier: WordTier = "normal"

                        if (
                            ultraWordList.length > 0 &&
                            ultraRareWordColor &&
                            activeUltraCount < maxActiveUltraWords &&
                            roll < ultraRareWordChance
                        ) {
                            chosen = ultraWordList[Math.floor(Math.random() * ultraWordList.length)]
                            tier = "ultra"
                            activeUltraCount++
                        } else if (wordList.length > 0) {
                            chosen = wordList[Math.floor(Math.random() * wordList.length)]
                            tier =
                                rareWordColor && roll < ultraRareWordChance + rareWordChance
                                    ? "rare"
                                    : "normal"
                        }

                        if (chosen) {
                            activeWords[i] = {
                                text: chosen,
                                index: 0,
                                progress: 1,
                                tier,
                            }
                            activeWordCount++
                            continue
                        }
                    }

                    const text = chars[Math.floor(Math.random() * chars.length)] || ""
                    ctx.font = `500 ${fontSize}px 'JetBrains Mono', monospace`

                    if (variant === "rainbow" && !fixedColor) {
                        const hue = (Date.now() / 20 + i * 10) % 360
                        ctx.fillStyle = `hsl(${hue}, 100%, 50%)`
                    } else if (headColor && Math.random() > 0.35) {
                        ctx.fillStyle = headColor
                    } else if (fixedColor) {
                        ctx.fillStyle = fixedColor
                    } else if (variant === "cyan") {
                        ctx.fillStyle = isDark ? "#0FF" : "#0e7490"
                    } else {
                        ctx.fillStyle = isDark ? "#0F0" : "#15803d"
                    }

                    ctx.fillText(text, x, y)
                }

                if (y > logicalHeight && Math.random() > 0.975) {
                    drops[i] = 0
                }

                drops[i]++
            }
        }

        const interval = setInterval(draw, speed)

        return () => {
            clearInterval(interval)
            resizeObserver.disconnect()
        }
    }, [
        variant,
        fontSize,
        wordFontSize,
        speed,
        wordSpeedFactor,
        maxActiveWords,
        fixedColor,
        headColor,
        wordColor,
        rareWordColor,
        rareWordChance,
        ultraRareWords,
        ultraRareWordColor,
        ultraRareWordChance,
        maxActiveUltraWords,
        words,
        width,
        height,
        transparent,
    ])

    return (
        <canvas
            ref={canvasRef}
            className={cn("size-full block rounded-[inherit]", !transparent && "bg-background", className)}
            style={{ width, height }}
        />
    )
}
