package com.parental.monitoring.data

import android.app.usage.UsageStatsManager
import android.content.Context

class UsageCollector(private val context: Context) {
    fun collectTopAppUsage(): Pair<String, Int> {
        val manager = context.getSystemService(Context.USAGE_STATS_SERVICE) as UsageStatsManager
        val end = System.currentTimeMillis()
        val start = end - 15 * 60 * 1000
        val stats = manager.queryUsageStats(UsageStatsManager.INTERVAL_DAILY, start, end)
        val top = stats.maxByOrNull { it.totalTimeInForeground } ?: return Pair("unknown", 0)
        return Pair(top.packageName ?: "unknown", (top.totalTimeInForeground / 1000).toInt())
    }
}
