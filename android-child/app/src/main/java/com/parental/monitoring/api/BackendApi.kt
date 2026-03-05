package com.parental.monitoring.api

import retrofit2.Call
import retrofit2.http.Body
import retrofit2.http.POST

data class DeviceRegistrationRequest(val childId: String, val deviceName: String, val platform: String = "android")
data class LocationRequest(val childId: String, val latitude: Double, val longitude: Double, val recordedAt: String)
data class AppUsageRequest(val childId: String, val appPackage: String, val durationSeconds: Int, val capturedAt: String)

interface BackendApi {
    @POST("/child/register-device")
    fun registerDevice(@Body body: DeviceRegistrationRequest): Call<Map<String, Any>>

    @POST("/child/location")
    fun postLocation(@Body body: LocationRequest): Call<Map<String, Any>>

    @POST("/child/app-usage")
    fun postUsage(@Body body: AppUsageRequest): Call<Map<String, Any>>
}
