package com.mendihouse

import com.facebook.react.ReactActivity
import com.facebook.react.ReactActivityDelegate
import com.facebook.react.defaults.DefaultNewArchitectureEntryPoint.fabricEnabled
import com.facebook.react.defaults.DefaultReactActivityDelegate
import android.os.Bundle
import org.devio.rn.splashscreen.SplashScreen

class MainActivity : ReactActivity() {

    // Método onCreate sin @Override (no es necesario en Kotlin)
    override fun onCreate(savedInstanceState: Bundle?) {
        SplashScreen.show(this)  // Muestra la pantalla de inicio
        super.onCreate(savedInstanceState)
    }

    /**
     * Retorna el nombre del componente principal registrado desde JavaScript.
     * Esto se utiliza para programar la representación del componente.
     */
    override fun getMainComponentName(): String = "MendiHouse"

    /**
     * Retorna la instancia de [ReactActivityDelegate]. Usamos [DefaultReactActivityDelegate],
     * que permite habilitar la nueva arquitectura con el flag [fabricEnabled].
     */
    override fun createReactActivityDelegate(): ReactActivityDelegate =
        DefaultReactActivityDelegate(this, mainComponentName, fabricEnabled)
}
