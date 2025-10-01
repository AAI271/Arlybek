// Mobile Navigation Toggle
document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.querySelector(".nav-toggle")
  const navMenu = document.querySelector(".nav-menu")

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      navMenu.classList.toggle("active")
      navToggle.classList.toggle("active")
    })
  }

  // Smooth scrolling for navigation links
  const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]')
  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault()
      const targetId = this.getAttribute("href")
      const targetSection = document.querySelector(targetId)

      if (targetSection) {
        const headerHeight = document.querySelector(".header").offsetHeight
        const targetPosition = targetSection.offsetTop - headerHeight

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        })

        // Close mobile menu if open
        navMenu.classList.remove("active")
        navToggle.classList.remove("active")
      }
    })
  })

  // Header scroll effect
  const header = document.querySelector(".header")
  let lastScrollTop = 0

  window.addEventListener("scroll", () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop

    if (scrollTop > 100) {
      header.style.background = "rgba(255, 255, 255, 0.98)"
      header.style.boxShadow = "0 2px 20px rgba(0, 0, 0, 0.1)"
    } else {
      header.style.background = "rgba(255, 255, 255, 0.95)"
      header.style.boxShadow = "none"
    }

    lastScrollTop = scrollTop
  })

  // Intersection Observer for animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1"
        entry.target.style.transform = "translateY(0)"
      }
    })
  }, observerOptions)

  // Observe elements for scroll animations
  const animateElements = document.querySelectorAll(
    ".feature-card, .service-card, .testimonial-card, .about-text, .devices-showcase",
  )
  animateElements.forEach((el) => {
    el.style.opacity = "0"
    el.style.transform = "translateY(30px)"
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease"
    observer.observe(el)
  })

  // Counter animation for stats
  const stats = document.querySelectorAll(".stat-number")
  const statsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const target = entry.target
          const finalValue = target.textContent

          // Extract number from text
          const numMatch = finalValue.match(/[\d,]+/)
          if (numMatch) {
            const num = Number.parseInt(numMatch[0].replace(/,/g, ""))
            const suffix = finalValue.replace(numMatch[0], "")

            animateCounter(target, 0, num, 2000, suffix)
          }

          statsObserver.unobserve(target)
        }
      })
    },
    { threshold: 0.5 },
  )

  stats.forEach((stat) => {
    statsObserver.observe(stat)
  })

  // Counter animation function
  function animateCounter(element, start, end, duration, suffix = "") {
    const startTime = performance.now()

    function updateCounter(currentTime) {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)

      const current = Math.floor(start + (end - start) * easeOutQuart(progress))
      element.textContent = current.toLocaleString() + suffix

      if (progress < 1) {
        requestAnimationFrame(updateCounter)
      }
    }

    requestAnimationFrame(updateCounter)
  }

  // Easing function
  function easeOutQuart(t) {
    return 1 - Math.pow(1 - t, 4)
  }

  // CTA Button interaction
  const ctaButton = document.querySelector(".cta-button")
  if (ctaButton) {
    ctaButton.addEventListener("click", function () {
      // Add ripple effect
      const ripple = document.createElement("span")
      ripple.style.position = "absolute"
      ripple.style.borderRadius = "50%"
      ripple.style.background = "rgba(255, 255, 255, 0.6)"
      ripple.style.transform = "scale(0)"
      ripple.style.animation = "ripple 0.6s linear"
      ripple.style.left = "50%"
      ripple.style.top = "50%"
      ripple.style.width = "20px"
      ripple.style.height = "20px"
      ripple.style.marginLeft = "-10px"
      ripple.style.marginTop = "-10px"

      this.style.position = "relative"
      this.style.overflow = "hidden"
      this.appendChild(ripple)

      setTimeout(() => {
        ripple.remove()
      }, 600)

      // Simulate action (replace with actual functionality)
      console.log("CTA button clicked - redirect to contact form or booking page")
    })
  }

  // Add ripple animation CSS
  const style = document.createElement("style")
  style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        .nav-menu.active {
            display: flex;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: rgba(255, 255, 255, 0.98);
            backdrop-filter: blur(20px);
            flex-direction: column;
            padding: 2rem;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
            border-top: 1px solid rgba(255, 255, 255, 0.2);
        }
        
        .nav-toggle.active span:nth-child(1) {
            transform: rotate(45deg) translate(5px, 5px);
        }
        
        .nav-toggle.active span:nth-child(2) {
            opacity: 0;
        }
        
        .nav-toggle.active span:nth-child(3) {
            transform: rotate(-45deg) translate(7px, -6px);
        }
        
        @media (max-width: 768px) {
            .nav-menu {
                display: none;
            }
        }
    `
  document.head.appendChild(style)

  // Parallax effect for hero section
  window.addEventListener("scroll", () => {
    const scrolled = window.pageYOffset
    const parallaxElements = document.querySelectorAll(".hologram-container")

    parallaxElements.forEach((element) => {
      const speed = 0.5
      element.style.transform = `translateY(${scrolled * speed}px)`
    })
  })

  // Device showcase animation
  const devices = document.querySelectorAll(".device")
  devices.forEach((device, index) => {
    device.addEventListener("mouseenter", function () {
      this.style.transform = "scale(1.1) translateY(-5px)"
      this.style.boxShadow = "0 20px 40px rgba(255, 107, 53, 0.3)"
    })

    device.addEventListener("mouseleave", function () {
      this.style.transform = "scale(1) translateY(0)"
      this.style.boxShadow = "0 8px 32px rgba(0, 0, 0, 0.1)"
    })
  })

  // Smart Tablet Controls
  let controlsInitialized = false
  let currentMode = null

  const initTabletControls = () => {
    const isMobile = window.innerWidth <= 768
    const newMode = isMobile ? "mobile" : "desktop"

    if (controlsInitialized && currentMode === newMode) {
      return
    }

    cleanupControls()

    currentMode = newMode

    if (isMobile) {
      initMobileControls()
    } else {
      initDesktopControls()
    }

    controlsInitialized = true
  }

  const cleanupControls = () => {
    const controlCards = document.querySelectorAll(".control-card")
    controlCards.forEach((card) => {
      // Clone and replace to remove all event listeners
      const newCard = card.cloneNode(true)
      card.parentNode.replaceChild(newCard, card)
    })
  }

  const initMobileControls = () => {
    const controlCards = document.querySelectorAll(".control-card")

    // Initialize mobile values
    let temperatureValue = 72
    let volumeValue = 65

    controlCards.forEach((card) => {
      const cardType = card.classList[1] // Get the specific control type

      // Add mobile value display for sliders
      if (cardType === "temperature-control" || cardType === "music-control") {
        card.classList.add("mobile-slider")
        const valueDisplay = document.createElement("div")
        valueDisplay.className = "mobile-value"

        if (cardType === "temperature-control") {
          valueDisplay.textContent = temperatureValue + "°F"
        } else if (cardType === "music-control") {
          valueDisplay.textContent = volumeValue + "%"
        }

        card.appendChild(valueDisplay)
      }

      // Handle touch events for sliders
      if (cardType === "temperature-control" || cardType === "music-control") {
        let startX,
          startValue,
          isDragging = false

        card.addEventListener("touchstart", (e) => {
          startX = e.touches[0].clientX
          startValue = cardType === "temperature-control" ? temperatureValue : volumeValue
          isDragging = true
          e.preventDefault()
        })

        card.addEventListener("touchmove", (e) => {
          if (!isDragging) return

          const currentX = e.touches[0].clientX
          const deltaX = currentX - startX
          const sensitivity = 0.5 // Adjust sensitivity

          if (cardType === "temperature-control") {
            temperatureValue = Math.max(60, Math.min(85, startValue + Math.round(deltaX * sensitivity)))
            const valueDisplay = card.querySelector(".mobile-value")
            valueDisplay.textContent = temperatureValue + "°F"

            // Update progress bar
            const percentage = ((temperatureValue - 60) / (85 - 60)) * 100
            card.style.setProperty("--slider-width", percentage + "%")

            // Temperature warnings
            if (temperatureValue >= 80) {
              showNotification(
                "warning",
                "High Temperature",
                `Temperature set to ${temperatureValue}°F. This may increase energy consumption.`,
              )
            }
          } else if (cardType === "music-control") {
            volumeValue = Math.max(0, Math.min(100, startValue + Math.round(deltaX * sensitivity)))
            const valueDisplay = card.querySelector(".mobile-value")
            valueDisplay.textContent = volumeValue + "%"

            // Update progress bar
            card.style.setProperty("--slider-width", volumeValue + "%")

            // Volume warnings
            if (volumeValue >= 90) {
              showNotification(
                "warning",
                "High Volume",
                "Volume is very high. Consider lowering to protect your hearing.",
              )
            } else if (volumeValue === 0) {
              showNotification("info", "Music Muted", "Volume has been muted.")
            }
          }

          e.preventDefault()
        })

        card.addEventListener("touchend", () => {
          isDragging = false
        })
      } else {
        // Simple toggle for other controls
        card.addEventListener("click", () => {
          card.classList.toggle("mobile-active")
          const isActive = card.classList.contains("mobile-active")

          // Handle different control types
          switch (cardType) {
            case "lights-control":
              if (isActive) {
                document.documentElement.classList.remove("dark-theme")
                showNotification("success", "Lights On", "Living room lights are now on. Light theme activated.")
              } else {
                document.documentElement.classList.add("dark-theme")
                showNotification("info", "Lights Off", "Living room lights are now off. Dark theme activated.")
              }
              break

            case "security-control":
              showNotification(
                isActive ? "success" : "warning",
                isActive ? "Security Armed" : "Security Disarmed",
                isActive ? "All security sensors are now active and monitoring." : "Security system has been disarmed.",
              )
              break

            case "energy-control":
              showNotification(
                isActive ? "success" : "info",
                isActive ? "Eco Mode On" : "Eco Mode Off",
                isActive ? "Energy saving mode activated." : "Standard power mode activated.",
              )
              break

            case "camera-control":
              showNotification(
                isActive ? "success" : "warning",
                isActive ? "Cameras Online" : "Cameras Offline",
                isActive ? "All 4 security cameras are now active." : "Security cameras have been disabled.",
              )
              break

            case "door-control":
              showNotification(
                isActive ? "success" : "warning",
                isActive ? "Door Locked" : "Door Unlocked",
                isActive ? "Front door is now securely locked." : "Front door has been unlocked.",
              )
              break

            case "garden-control":
              showNotification(
                isActive ? "success" : "info",
                isActive ? "Garden Watering" : "Garden Off",
                isActive
                  ? "Automatic garden irrigation system is now active."
                  : "Garden watering system has been turned off.",
              )
              break
          }

          // Visual feedback
          card.style.transform = "scale(0.95)"
          setTimeout(() => {
            card.style.transform = "scale(1)"
          }, 150)
        })
      }
    })

    // Update CSS custom properties for slider progress
    const style = document.createElement("style")
    style.textContent = `
      .temperature-control.mobile-slider::after {
        width: var(--slider-width, 60%);
      }
      .music-control.mobile-slider::after {
        width: var(--slider-width, 65%);
      }
    `
    document.head.appendChild(style)
  }

  const initDesktopControls = () => {
    const lightToggle = document.querySelector('.toggle-switch[data-control="lights"]')
    const lightStatus = document.querySelector(".lights-control .status-text")

    if (lightToggle) {
      lightToggle.addEventListener("click", function () {
        this.classList.toggle("active")
        const isOn = this.classList.contains("active")
        lightStatus.textContent = isOn ? "On" : "Off"

        if (isOn) {
          document.documentElement.classList.remove("dark-theme")
          showNotification("success", "Lights On", "Living room lights are now on. Light theme activated.")
        } else {
          document.documentElement.classList.add("dark-theme")
          showNotification("info", "Lights Off", "Living room lights are now off. Dark theme activated.")
        }

        // Add visual feedback
        this.style.transform = "scale(0.95)"
        setTimeout(() => {
          this.style.transform = "scale(1)"
        }, 150)
      })
    }

    const tempButtons = document.querySelectorAll(".temp-btn")
    const currentTempDisplay = document.querySelector(".current-temp")
    let currentTemp = 72

    tempButtons.forEach((btn) => {
      btn.addEventListener("click", function () {
        const action = this.getAttribute("data-action")

        if (action === "increase" && currentTemp < 85) {
          currentTemp++
        } else if (action === "decrease" && currentTemp > 60) {
          currentTemp--
        }

        currentTempDisplay.textContent = currentTemp + "°F"

        if (currentTemp >= 80) {
          showNotification(
            "warning",
            "High Temperature",
            `Temperature set to ${currentTemp}°F. This may increase energy consumption.`,
          )
        } else if (currentTemp <= 65) {
          showNotification("info", "Energy Saving", `Temperature set to ${currentTemp}°F. Great for energy savings!`)
        } else if (currentTemp === 72) {
          showNotification("success", "Optimal Temperature", "Temperature set to optimal comfort level.")
        }

        // Visual feedback
        this.style.transform = "scale(0.9)"
        setTimeout(() => {
          this.style.transform = "scale(1)"
        }, 150)
      })
    })

    const securityToggle = document.querySelector('.toggle-switch[data-control="security"]')
    const securityStatus = document.querySelector(".security-control .status-text")
    const securityIndicator = document.querySelector(".security-control .status-indicator")

    if (securityToggle) {
      securityToggle.addEventListener("click", function () {
        this.classList.toggle("active")
        const isArmed = this.classList.contains("active")

        securityStatus.textContent = isArmed ? "Armed" : "Disarmed"
        securityIndicator.classList.toggle("active", isArmed)

        if (isArmed) {
          showNotification("success", "Security Armed", "All security sensors are now active and monitoring.")
        } else {
          showNotification(
            "warning",
            "Security Disarmed",
            "Security system has been disarmed. Your home is not being monitored.",
          )
        }

        this.style.transform = "scale(0.95)"
        setTimeout(() => {
          this.style.transform = "scale(1)"
        }, 150)
      })
    }

    const volumeSlider = document.querySelector(".volume-slider")

    if (volumeSlider) {
      volumeSlider.addEventListener("input", function () {
        const volume = this.value

        // Update slider appearance
        const percentage = (volume / this.max) * 100
        this.style.background = `linear-gradient(to right, var(--primary-orange) 0%, var(--primary-orange) ${percentage}%, #ddd ${percentage}%, #ddd 100%)`

        // Volume notifications
        if (volume == 0) {
          showNotification("info", "Music Muted", "Volume has been muted.")
        } else if (volume >= 90) {
          showNotification("warning", "High Volume", "Volume is very high. Consider lowering to protect your hearing.")
        }
      })

      // Initialize volume slider appearance
      const initialVolume = (volumeSlider.value / volumeSlider.max) * 100
      volumeSlider.style.background = `linear-gradient(to right, var(--primary-orange) 0%, var(--primary-orange) ${initialVolume}%, #ddd ${initialVolume}%, #ddd 100%)`
    }

    const ecoToggle = document.querySelector('.toggle-switch[data-control="eco"]')

    if (ecoToggle) {
      ecoToggle.addEventListener("click", function () {
        this.classList.toggle("active")
        const isEcoMode = this.classList.contains("active")

        if (isEcoMode) {
          showNotification("success", "Eco Mode On", "Energy saving mode activated. Optimizing power consumption.")
        } else {
          showNotification("info", "Eco Mode Off", "Standard power mode activated.")
        }

        this.style.transform = "scale(0.95)"
        setTimeout(() => {
          this.style.transform = "scale(1)"
        }, 150)
      })
    }

    const cameraToggle = document.querySelector('.toggle-switch[data-control="cameras"]')
    const cameraCount = document.querySelector(".camera-count")
    const cameraLabel = document.querySelector(".camera-label")

    if (cameraToggle) {
      cameraToggle.addEventListener("click", function () {
        this.classList.toggle("active")
        const isCamerasOn = this.classList.contains("active")

        if (isCamerasOn) {
          cameraCount.textContent = "4"
          cameraLabel.textContent = "Active"
          showNotification("success", "Cameras Online", "All 4 security cameras are now active and recording.")
        } else {
          cameraCount.textContent = "0"
          cameraLabel.textContent = "Offline"
          showNotification(
            "warning",
            "Cameras Offline",
            "Security cameras have been disabled. Your home is not being monitored.",
          )
        }

        this.style.transform = "scale(0.95)"
        setTimeout(() => {
          this.style.transform = "scale(1)"
        }, 150)
      })
    }

    const tabletScreen = document.querySelector(".tablet-screen")
    if (tabletScreen) {
      tabletScreen.addEventListener("click", () => {
        const glow = document.querySelector(".tablet-glow")
        glow.style.animation = "none"
        glow.offsetHeight // Trigger reflow
        glow.style.animation = "glowPulse 1s ease-in-out"
      })
    }

    const doorToggle = document.querySelector('.toggle-switch[data-control="door"]')
    const doorStatus = document.querySelector(".door-control .status-text")

    if (doorToggle) {
      doorToggle.addEventListener("click", function () {
        this.classList.toggle("active")
        const isLocked = this.classList.contains("active")
        doorStatus.textContent = isLocked ? "Locked" : "Unlocked"

        if (isLocked) {
          showNotification("success", "Door Locked", "Front door is now securely locked.")
        } else {
          showNotification(
            "warning",
            "Door Unlocked",
            "Front door has been unlocked. Remember to lock it when leaving.",
          )
        }

        this.style.transform = "scale(0.95)"
        setTimeout(() => {
          this.style.transform = "scale(1)"
        }, 150)
      })
    }

    const blindsButtons = document.querySelectorAll(".blinds-btn")
    const positionText = document.querySelector(".position-text")
    let blindsPosition = 50

    blindsButtons.forEach((btn) => {
      btn.addEventListener("click", function () {
        const action = this.getAttribute("data-action")

        if (action === "up" && blindsPosition < 100) {
          blindsPosition += 10
        } else if (action === "down" && blindsPosition > 0) {
          blindsPosition -= 10
        }

        positionText.textContent = blindsPosition + "%"

        if (blindsPosition === 100) {
          showNotification("info", "Blinds Fully Open", "Maximum natural light is now entering your home.")
        } else if (blindsPosition === 0) {
          showNotification("info", "Blinds Closed", "Privacy mode activated. Blinds are fully closed.")
        }

        this.style.transform = "scale(0.9)"
        setTimeout(() => {
          this.style.transform = "scale(1)"
        }, 150)
      })
    })

    const gardenToggle = document.querySelector('.toggle-switch[data-control="garden"]')
    const gardenStatus = document.querySelector(".garden-control .status-text")

    if (gardenToggle) {
      gardenToggle.addEventListener("click", function () {
        this.classList.toggle("active")
        const isWatering = this.classList.contains("active")
        gardenStatus.textContent = isWatering ? "Watering" : "Off"

        if (isWatering) {
          showNotification("success", "Garden Watering", "Automatic garden irrigation system is now active.")
        } else {
          showNotification("info", "Garden Off", "Garden watering system has been turned off.")
        }

        this.style.transform = "scale(0.95)"
        setTimeout(() => {
          this.style.transform = "scale(1)"
        }, 150)
      })
    }
  }

  // Initialize tablet controls
  initTabletControls()

  window.addEventListener(
    "resize",
    debounce(() => {
      initTabletControls()
    }, 250),
  )

  const demoBtns = document.querySelectorAll(".demo-btn")
  const demoHouse = document.querySelector(".demo-house")
  const demoStatus = document.querySelector(".demo-status")

  if (demoBtns.length > 0 && demoHouse) {
    demoBtns.forEach((btn) => {
      btn.addEventListener("click", function () {
        // Remove active class from all buttons
        demoBtns.forEach((b) => b.classList.remove("active"))

        // Add active class to clicked button
        this.classList.add("active")

        // Activate demo house
        demoHouse.classList.add("active")

        // Update status based on button
        const demoType = this.getAttribute("data-demo")
        const statusMessages = {
          lights: "Lights toggled!",
          curtains: "Curtains adjusted!",
          temp: "Temperature changed!",
          security: "Security armed!",
        }

        demoStatus.textContent = statusMessages[demoType] || "Action completed!"

        // Reset after animation
        setTimeout(() => {
          demoHouse.classList.remove("active")
          this.classList.remove("active")
          demoStatus.textContent = "Ready to control"
        }, 2000)
      })
    })
  }

  const faqItems = document.querySelectorAll(".faq-item")

  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question")

    question.addEventListener("click", () => {
      // Close other items
      faqItems.forEach((otherItem) => {
        if (otherItem !== item) {
          otherItem.classList.remove("active")
        }
      })

      // Toggle current item
      item.classList.toggle("active")
    })
  })

  const ctaButtonLarge = document.querySelector(".cta-button-large")
  if (ctaButtonLarge) {
    ctaButtonLarge.addEventListener("click", function () {
      showNotification(
        "success",
        "Demo Request Received",
        "Thank you for your interest! Our team will contact you within 24 hours to schedule your free consultation.",
      )

      // Add ripple effect
      const ripple = document.createElement("span")
      ripple.style.position = "absolute"
      ripple.style.borderRadius = "50%"
      ripple.style.background = "rgba(255, 255, 255, 0.6)"
      ripple.style.transform = "scale(0)"
      ripple.style.animation = "ripple 0.6s linear"
      ripple.style.left = "50%"
      ripple.style.top = "50%"
      ripple.style.width = "20px"
      ripple.style.height = "20px"
      ripple.style.marginLeft = "-10px"
      ripple.style.marginTop = "-10px"

      this.style.position = "relative"
      this.style.overflow = "hidden"
      this.appendChild(ripple)

      setTimeout(() => {
        ripple.remove()
      }, 600)
    })
  }

  const pricingBtns = document.querySelectorAll(".pricing-btn")
  pricingBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      const planName = this.closest(".pricing-card").querySelector("h3").textContent
      showNotification(
        "success",
        `${planName} Plan Selected`,
        "Great choice! Our team will contact you to finalize your smart home setup.",
      )
    })
  })
})

// Performance optimization: Debounce scroll events
function debounce(func, wait) {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

// Apply debounce to scroll events
const debouncedScrollHandler = debounce(() => {
  // Scroll-based animations can be added here
}, 10)

window.addEventListener("scroll", debouncedScrollHandler)

function showNotification(type, title, message) {
  const container = document.getElementById("notification-container")
  const isMobile = window.innerWidth <= 768

  const notification = document.createElement("div")
  notification.className = `notification ${type}`

  const iconMap = {
    success: "fas fa-check-circle",
    warning: "fas fa-exclamation-triangle",
    error: "fas fa-times-circle",
    info: "fas fa-info-circle",
  }

  let displayMessage = message
  if (isMobile && message.length > 50) {
    displayMessage = message.substring(0, 47) + "..."
  }

  notification.innerHTML = `
    <div class="notification-header">
      <i class="${iconMap[type]} notification-icon"></i>
      <span class="notification-title">${title}</span>
    </div>
    <div class="notification-message">${displayMessage}</div>
    <button class="notification-close">&times;</button>
  `

  container.appendChild(notification)

  const autoRemove = setTimeout(
    () => {
      removeNotification(notification)
    },
    isMobile ? 3000 : 5000,
  )

  // Manual close
  const closeBtn = notification.querySelector(".notification-close")
  closeBtn.addEventListener("click", () => {
    clearTimeout(autoRemove)
    removeNotification(notification)
  })
}

function removeNotification(notification) {
  notification.style.animation = "slideOutNotification 0.3s ease forwards"
  setTimeout(() => {
    if (notification.parentNode) {
      notification.parentNode.removeChild(notification)
    }
  }, 300)
}
