import { useEffect, useRef } from "react"
import * as am5 from "@amcharts/amcharts5"
import * as am5xy from "@amcharts/amcharts5/xy"
import am5themes_Animated from "@amcharts/amcharts5/themes/Animated"

export default function TopGenreColumnChart({ animeList }) {
  const chartRef = useRef(null)

  useEffect(() => {
    if (!animeList || animeList.length === 0) return

    // 🧹 CLEAR PREVIOUS CHART
    chartRef.current.innerHTML = ""

    const root = am5.Root.new(chartRef.current)
    root.setThemes([am5themes_Animated.new(root)])

    // 📊 PROCESS DATA
    const genreCount = {}

    animeList.forEach((anime) => {
      anime.genres?.forEach((genre) => {
        genreCount[genre] = (genreCount[genre] || 0) + 1
      })
    })

    const chartData = Object.entries(genreCount)
      .map(([genre, value]) => ({ genre, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 5)

    // 📈 CREATE CHART
    const chart = root.container.children.push(
      am5xy.XYChart.new(root, {
        layout: root.verticalLayout,
      })
    )

    // X AXIS (GENRE)
    const xAxis = chart.xAxes.push(
      am5xy.CategoryAxis.new(root, {
        categoryField: "genre",
        renderer: am5xy.AxisRendererX.new(root, {
          minGridDistance: 30,
        }),
      })
    )

    xAxis.data.setAll(chartData)

    // Y AXIS (COUNT)
    const yAxis = chart.yAxes.push(
      am5xy.ValueAxis.new(root, {
        renderer: am5xy.AxisRendererY.new(root, {}),
      })
    )

    // 📊 SERIES
    const series = chart.series.push(
      am5xy.ColumnSeries.new(root, {
        name: "Anime Count",
        xAxis,
        yAxis,
        valueYField: "value",
        categoryXField: "genre",
        tooltip: am5.Tooltip.new(root, {
          labelText: "{categoryX}: {valueY}",
        }),
      })
    )

    series.columns.template.setAll({
      cornerRadiusTL: 6,
      cornerRadiusTR: 6,
      fillOpacity: 0.9,
    })

    series.data.setAll(chartData)

    // ✨ ANIMATION
    series.appear(1000)
    chart.appear(1000, 100)

    return () => {
      root.dispose()
    }
  }, [animeList])

  return (
    <div className="border rounded-lg p-4 bg-white">
      <h2 className="text-lg font-semibold mb-4">
        Top Genres
      </h2>
      <div
        ref={chartRef}
        className="w-full h-[300px]"
      />
    </div>
  )
}
