package com.parental.monitoring.service

import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.Service
import android.content.Intent
import android.os.Build
import android.os.IBinder
import androidx.work.ExistingPeriodicWorkPolicy
import androidx.work.PeriodicWorkRequestBuilder
import androidx.work.WorkManager
import com.parental.monitoring.worker.MonitoringWorker
import java.util.concurrent.TimeUnit

class MonitoringService : Service() {
    override fun onCreate() {
        super.onCreate()
        startForeground(1001, buildNotification())
        val request = PeriodicWorkRequestBuilder<MonitoringWorker>(5, TimeUnit.MINUTES).build()
        WorkManager.getInstance(this).enqueueUniquePeriodicWork(
            "monitoring-sync",
            ExistingPeriodicWorkPolicy.UPDATE,
            request
        )
    }

    override fun onBind(intent: Intent?): IBinder? = null

    private fun buildNotification(): Notification {
        val channelId = "monitoring_channel"
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            val channel = NotificationChannel(channelId, "Monitoring", NotificationManager.IMPORTANCE_LOW)
            val manager = getSystemService(NotificationManager::class.java)
            manager.createNotificationChannel(channel)
        }

        return Notification.Builder(this, channelId)
            .setContentTitle("Parental Monitoring Active")
            .setContentText("Location and app usage are synced every 5 minutes")
            .setSmallIcon(android.R.drawable.ic_dialog_info)
            .build()
    }
}
