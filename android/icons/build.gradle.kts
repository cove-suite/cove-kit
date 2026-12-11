import org.jetbrains.kotlin.gradle.dsl.JvmTarget
import groovy.json.JsonSlurper

plugins {
    alias(libs.plugins.android.library)
    alias(libs.plugins.kotlin.compose)
    `maven-publish`
}

// Single source of truth for the version is the npm package, so one Changesets release versions both.
val iconsVersion: String = (JsonSlurper().parse(rootDir.resolve("../packages/icons/package.json")) as Map<*, *>)["version"] as String

group = "com.github.cove-suite.cove-kit"
version = iconsVersion

android {
    namespace = "dev.cove.kit.icons"
    compileSdk {
        version = release(37) { minorApiLevel = 1 }
    }

    defaultConfig {
        minSdk = 26
        consumerProguardFiles("consumer-rules.pro")
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    buildFeatures {
        compose = true
    }

    publishing {
        singleVariant("release") {
            withSourcesJar()
        }
    }
}

kotlin {
    compilerOptions {
        jvmTarget.set(JvmTarget.JVM_17)
    }
}

dependencies {
    // The ImageVector code needs compose-ui; the BOM is only a version source for the consumer-visible deps.
    implementation(platform(libs.androidx.compose.bom))
    api(libs.androidx.compose.ui.graphics)
    implementation(libs.androidx.compose.ui)

    testImplementation(libs.junit)
}

afterEvaluate {
    publishing {
        publications {
            register<MavenPublication>("release") {
                from(components["release"])
                groupId = project.group.toString()
                artifactId = "icons"
                version = iconsVersion
                pom {
                    name.set("Cove icons")
                    description.set("The Cove icon pack as Android VectorDrawables and Compose ImageVectors.")
                    url.set("https://github.com/cove-suite/cove-kit")
                }
            }
        }
    }
}
