package com.parental.monitoring.repository

import com.parental.monitoring.api.AppUsageRequest
import com.parental.monitoring.api.BackendApi
import com.parental.monitoring.api.LocationRequest

class MonitoringRepository(private val api: BackendApi) {
    fun sendLocation(location: LocationRequest) {
        api.postLocation(location).execute()
    }

    fun sendUsage(usage: AppUsageRequest) {
        api.postUsage(usage).execute()
    }
}
