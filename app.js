(function () {
  'use strict';

  const STORAGE_KEY = 'ens101_rocket_roadmap_progress_v1';
  const DEADLINE = new Date('2027-01-08T17:00:00+03:00');

  const PHASES = [
    {
      id: 'faz-0',
      badge: 'FAZ 0',
      title: 'Tasarım ve Ortam Kurulumu',
      dates: '6 – 7 Aralık 2026',
      goal: 'Kod yazmaya başlamadan önce araç setini, klasör yapısını, veri şemalarını ve fiziksel varsayımları sabitlemek.',
      tasks: [
        {
          id: 'f0-env',
          text: 'Ana geliştirme ortamını kesinleştir (MATLAB veya GNU Octave)',
          detail: 'Grafik ve uicontrol uyumluluğu için tek bir birincil ortam seç ve klasör iskeletini oluştur.'
        },
        {
          id: 'f0-structs',
          text: 'Veri yapılarını (struct) tanımla: rocket, params, result',
          detail: 'dry_mass, fuel_mass, max_thrust, burn_time, thrust_pct, launch_angle_deg, dt ve g alanlarını standartlaştır.'
        },
        {
          id: 'f0-assumptions',
          text: 'Fiziksel varsayımlar listesini çıkar',
          detail: 'Sabit yerçekimi (9.81 m/s²), düz yüzey, başlangıçta sürtünmesiz ortam — teknik raporun 3. bölüm taslağı.'
        }
      ]
    },
    {
      id: 'faz-1',
      badge: 'FAZ 1',
      title: 'Fizik Motoru ve Analitik Doğrulama',
      dates: '8 – 12 Aralık 2026',
      goal: 'Arayüze geçmeden önce 1D/2D hareket denklemlerini, sayısal entegrasyonu ve analitik doğrulama testlerini tamamlamak.',
      tasks: [
        {
          id: 'f1-eq',
          text: 'Yanma ve serbest uçuş ivme denklemlerini yaz (step_rocket.m)',
          detail: 'Açılı fırlatmada F_x ve F_y bileşenleri; F_y <= mg durumunda yerden kalkmama kontrolü.'
        },
        {
          id: 'f1-sim',
          text: 'Zaman adımlı uçuş döngüsünü kur (simulate_flight.m)',
          detail: 'Euler (dt = 0.01 s) ve opsiyonel RK4; y <= 0 anı için doğrusal interpolasyonla kesin iniş zamanı.'
        },
        {
          id: 'f1-validate',
          text: 'Analitik doğrulama scriptini çalıştır (tests/validate_physics.m)',
          detail: 'dt = 0.1, 0.01, 0.001 s için sayısal ve analitik h_max değerlerini karşılaştır; hata tablolarını rapor için kaydet.'
        }
      ]
    },
    {
      id: 'faz-2',
      badge: 'FAZ 2',
      title: '5 Seviyenin Oyun Mantığı',
      dates: '13 – 19 Aralık 2026',
      goal: 'Arayüzden bağımsız olarak komut satırından doğrulanabilen 5 seviye, hedef üretimi ve çarpışma motorunu yazmak.',
      tasks: [
        {
          id: 'f2-catalog',
          text: 'Roket kataloğunu oluştur (config/rockets_config.m)',
          detail: 'En az 3 dengeli roket profili: Hafif Araştırma, Standart Orta, Ağır İtki.'
        },
        {
          id: 'f2-l1-l2',
          text: 'Level 1 (Dikey) ve Level 2 (Hedef İrtifa) mantığını yaz',
          detail: 'Roketin ulaşabileceği aralıkta geçerli hedef irtifa üretimi ve hata oranına dayalı puanlama.'
        },
        {
          id: 'f2-l3-l4',
          text: 'Level 3 (Açılı) ve Level 4 (Sabit Hedefler) mantığını yaz',
          detail: 'Maksimum irtifa, menzil hesabı ve doğru parçası–çember mesafesiyle tunneling önleyici çarpışma kontrolü.'
        },
        {
          id: 'f2-l5',
          text: 'Level 5 (Hareketli Hedefler) zaman senkronizasyonunu kur',
          detail: 'Sabit hızlı veya sinüzoidal hareket desenleri (update_targets.m) ve her t_k adımında eşzamanlı çarpışma kontrolü.'
        }
      ]
    },
    {
      id: 'faz-3',
      badge: 'FAZ 3',
      title: 'Teknik Arayüz, Görselleştirme ve Animasyon',
      dates: '20 – 26 Aralık 2026',
      goal: 'Sade, okunaklı, uçuş telemetri paneli estetiğinde arayüz ve akıcı roket animasyonu geliştirmek.',
      tasks: [
        {
          id: 'f3-ui',
          text: 'Ana pencere ve kontrol panelini oluştur (ui/create_game_ui.m)',
          detail: 'Seviye ve roket seçici, itki slider/kutusu, açı girişi (Level 3–5), Fırlat ve Sıfırla butonları.'
        },
        {
          id: 'f3-anim',
          text: 'Performanslı yörünge animasyonunu yaz (ui/animate_flight.m)',
          detail: 'animatedline / XData-YData güncellemesi ve drawnow limitrate; Level 5 hareketli hedef eşzamanlı çizimi.'
        },
        {
          id: 'f3-hud',
          text: 'Telemetri göstergelerini ve renk disiplinini uygula (ui/draw_hud.m)',
          detail: 'Anlık irtifa, hız, kalan yanma süresi, skor; açık zemin ve mat lacivert/kiremit/yeşil paleti.'
        }
      ]
    },
    {
      id: 'faz-4',
      badge: 'FAZ 4',
      title: 'Kontrollü Bonus Özellikler ve Uç Testler',
      dates: '27 – 30 Aralık 2026',
      goal: '5 zorunlu seviye hatasız çalıştıktan sonra seçili bonusları eklemek ve tüm uç durumları test etmek.',
      tasks: [
        {
          id: 'f4-bonus',
          text: 'En fazla 2–3 temiz ek özellik uygula',
          detail: 'Değişken yakıt kütlesi m(t), opsiyonel hava direnci toggle veya yerel skor tablosu (.csv/.mat).'
        },
        {
          id: 'f4-edge',
          text: 'Uç durum (edge case) testlerini tamamla',
          detail: '%0 ve yetersiz itki, 0°/90° açı, geçersiz metin girdileri ve seviye geçişlerinde grafik temizliği.'
        }
      ]
    },
    {
      id: 'faz-5',
      badge: 'FAZ 5',
      title: 'Teknik Rapor ve Teknik Poster',
      dates: '31 Aralık 2026 – 5 Ocak 2027',
      goal: 'Değerlendirmenin %30’unu oluşturan 8 bölümlük teknik raporu ve mühendislik posterini tamamlamak.',
      tasks: [
        {
          id: 'f5-report',
          text: '8 zorunlu bölümlü teknik raporu yaz',
          detail: 'Giriş, fizik modeli, varsayımlar, sayısal yöntemler, mimari/akış şemaları, 5 seviye, doğrulama, sonuç.'
        },
        {
          id: 'f5-charts',
          text: 'Doğrulama grafiklerini ve 5 seviye ekran görüntülerini üret',
          detail: 'Euler vs analitik hata grafiği, Δt hassasiyet tablosu ve yüksek çözünürlüklü 5 seviye görüntüsü.'
        },
        {
          id: 'f5-poster',
          text: '3 sütunlu mühendislik posterini tasarla',
          detail: 'Sol: Fizik & Sayısal Yöntem, Orta: Mimari & 5 Seviye, Sağ: Doğrulama & Sonuçlar (mat, baskıya uygun tasarım).'
        }
      ]
    },
    {
      id: 'faz-6',
      badge: 'FAZ 6',
      title: 'Paketleme, Temiz Kurulum Testi ve Teslim',
      dates: '6 – 8 Ocak 2027 (17:00)',
      goal: 'Projenin başka bir bilgisayarda sorunsuz çalıştığını doğrulamak ve sunuma hazırlanmak.',
      tasks: [
        {
          id: 'f6-clean',
          text: 'Temiz klasörde tek komutla (main.m) çalıştırma testi yap',
          detail: 'Harici yol/dosya bağımlılığı olmadığını doğrula; README.md başlatma talimatlarını güncelle.'
        },
        {
          id: 'f6-defense',
          text: 'Sunum ve mühendislik soruları provası yap',
          detail: 'Δt seçimi, yakıt bitimi sonrası yükselme (atalet) ve Level 5 çarpışma mantığı açıklamalarına hazırlan.'
        }
      ]
    }
  ];

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveProgress(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Yerel depolama kapalıysa sessizce devam et
    }
  }

  let progress = loadProgress();
  let showOnlyRemaining = false;

  const phasesContainer = document.getElementById('phases-container');
  const overallPercentEl = document.getElementById('overall-percent');
  const overallBarEl = document.getElementById('overall-bar');
  const taskCounterEl = document.getElementById('task-counter');
  const filterCheckbox = document.getElementById('filter-remaining');
  const resetBtn = document.getElementById('reset-btn');
  const printBtn = document.getElementById('print-btn');
  const copyTreeBtn = document.getElementById('copy-tree-btn');
  const countdownEl = document.getElementById('countdown-text');

  function updateCountdown() {
    const now = new Date();
    const diffMs = DEADLINE.getTime() - now.getTime();
    if (diffMs <= 0) {
      countdownEl.textContent = 'Teslim süresi doldu';
      return;
    }
    const totalHours = Math.floor(diffMs / (1000 * 60 * 60));
    const days = Math.floor(totalHours / 24);
    const hours = totalHours % 24;
    countdownEl.textContent = `${days} gün ${hours} saat`;
  }

  function updateSummary() {
    let total = 0;
    let done = 0;

    PHASES.forEach((phase) => {
      let phaseDone = 0;
      phase.tasks.forEach((task) => {
        total += 1;
        if (progress[task.id]) {
          done += 1;
          phaseDone += 1;
        }
      });

      const card = document.querySelector(`[data-phase-id="${phase.id}"]`);
      if (card) {
        const pct = Math.round((phaseDone / phase.tasks.length) * 100);
        const fill = card.querySelector('.phase-bar-fill');
        const count = card.querySelector('.phase-count');
        fill.style.width = `${pct}%`;
        count.textContent = `${phaseDone}/${phase.tasks.length}`;
        card.classList.toggle('is-complete', phaseDone === phase.tasks.length);
      }
    });

    const overallPct = total > 0 ? Math.round((done / total) * 100) : 0;
    overallPercentEl.textContent = `${overallPct}%`;
    overallBarEl.style.width = `${overallPct}%`;
    taskCounterEl.textContent = `${done} / ${total} görev tamamlandı`;
  }

  function applyFilter() {
    const items = phasesContainer.querySelectorAll('.task-item');
    items.forEach((item) => {
      const isDone = item.classList.contains('done');
      item.classList.toggle('is-hidden', showOnlyRemaining && isDone);
    });
  }

  function renderPhases() {
    phasesContainer.innerHTML = '';

    PHASES.forEach((phase) => {
      const card = document.createElement('article');
      card.className = 'phase-card';
      card.dataset.phaseId = phase.id;

      const header = document.createElement('div');
      header.className = 'phase-header';
      header.innerHTML = `
        <div class="phase-title-group">
          <span class="phase-badge">${phase.badge}</span>
          <h3 class="phase-title">${phase.title}</h3>
          <span class="phase-dates">${phase.dates}</span>
        </div>
        <div class="phase-progress">
          <div class="phase-bar"><div class="phase-bar-fill" style="width: 0%"></div></div>
          <span class="phase-count">0/${phase.tasks.length}</span>
        </div>
      `;

      const body = document.createElement('div');
      body.className = 'phase-body';

      const goal = document.createElement('p');
      goal.className = 'phase-goal';
      goal.textContent = phase.goal;
      body.appendChild(goal);

      const list = document.createElement('ul');
      list.className = 'task-list';

      phase.tasks.forEach((task) => {
        const li = document.createElement('li');
        li.className = 'task-item';
        const checked = Boolean(progress[task.id]);
        if (checked) li.classList.add('done');

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.id = task.id;
        checkbox.checked = checked;

        checkbox.addEventListener('change', () => {
          progress[task.id] = checkbox.checked;
          li.classList.toggle('done', checkbox.checked);
          saveProgress(progress);
          updateSummary();
          applyFilter();
        });

        const label = document.createElement('label');
        label.className = 'task-label';
        label.htmlFor = task.id;
        label.innerHTML = `
          <span class="task-text">${task.text}</span>
          <span class="task-detail">${task.detail}</span>
        `;

        li.appendChild(checkbox);
        li.appendChild(label);
        list.appendChild(li);
      });

      body.appendChild(list);
      card.appendChild(header);
      card.appendChild(body);
      phasesContainer.appendChild(card);
    });

    updateSummary();
    applyFilter();
  }

  filterCheckbox.addEventListener('change', () => {
    showOnlyRemaining = filterCheckbox.checked;
    applyFilter();
  });

  resetBtn.addEventListener('click', () => {
    if (!window.confirm('Tüm görev işaretlemelerini sıfırlamak istediğinize emin misiniz?')) {
      return;
    }
    progress = {};
    saveProgress(progress);
    renderPhases();
  });

  printBtn.addEventListener('click', () => {
    window.print();
  });

  copyTreeBtn.addEventListener('click', async () => {
    const text = document.getElementById('folder-tree').innerText;
    try {
      await navigator.clipboard.writeText(text);
      copyTreeBtn.textContent = 'Kopyalandı';
      setTimeout(() => {
        copyTreeBtn.textContent = 'Yapıyı Kopyala';
      }, 1600);
    } catch {
      copyTreeBtn.textContent = 'Kopyalanamadı';
    }
  });

  renderPhases();
  updateCountdown();
  setInterval(updateCountdown, 60000);
})();
