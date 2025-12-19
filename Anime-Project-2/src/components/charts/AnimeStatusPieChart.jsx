import { useEffect, useRef } from "react"
import * as am5 from "@amcharts/amcharts5"
import * as am5percent from "@amcharts/amcharts5/percent"
import am5themes_Animated from "@amcharts/amcharts5/themes/Animated"

export default function AnimeStatusPieChart({ animeList }) {
  const chartRef = useRef(null)

  useEffect(() => {
    if (!animeList || animeList.length === 0) return

    const root = am5.Root.new(chartRef.current)
    root.setThemes([am5themes_Animated.new(root)])

    const chart = root.container.children.push(
      am5percent.PieChart.new(root, {
        layout: root.verticalLayout,
      })
    )

    const series = chart.series.push(
      am5percent.PieSeries.new(root, {
        valueField: "value",
        categoryField: "category",
        alignLabels: true,
      })
    )

    /* 📊 HITUNG STATUS */
    const statusCount = {
      Watching: 0,
      "Plan to Watch": 0,
      Completed: 0,
      Dropped: 0,
    }

    animeList.forEach((anime) => {
      if (statusCount[anime.collectionStatus] !== undefined) {
        statusCount[anime.collectionStatus]++
      }
    })

    series.data.setAll([
      { category: "Watching", value: statusCount["Watching"] },
      { category: "Plan to Watch", value: statusCount["Plan to Watch"] },
      { category: "Completed", value: statusCount["Completed"] },
      { category: "Dropped", value: statusCount["Dropped"] },
    ])

    /* 🎨 WARNA SESUAI STATUS (ORDER PENTING!) */
    series.get("colors").set("colors", [
      am5.color(0x2563eb), // Watching → Blue
      am5.color(0x9ca3af), // Plan → Gray
      am5.color(0x16a34a), // Completed → Green
      am5.color(0xdc2626), // Dropped → Red
    ])

    /* LABEL & TOOLTIP */
    series.labels.template.set("text", "{category}: {value}")
    series.slices.template.set("tooltipText", "{category}: {value}")

    /* LEGEND */
    const legend = chart.children.push(
      am5.Legend.new(root, {
        centerX: am5.percent(50),
        x: am5.percent(50),
        marginTop: 15,
      })
    )
    legend.data.setAll(series.dataItems)

    return () => {
      root.dispose()
    }
  }, [animeList])

  return (
    <div className="border rounded-lg p-4 bg-white">
      <h2 className="text-lg font-semibold mb-4">
        Anime Status Distribution
      </h2>
      <div ref={chartRef} className="w-full h-[300px]" />
    </div>
  )
}
