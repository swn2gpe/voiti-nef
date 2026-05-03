// =============================================
// Controller: CollectionController — Filtres, images API, modale
// =============================================

document.addEventListener('DOMContentLoaded', () => {
    const applyBtn = document.getElementById('apply-filters-btn');
    if (!applyBtn) return; // Pas sur la page collection

    // === Images API imagin.studio ===
    // Pour enlever le watermark : créer un compte gratuit sur https://www.imagin.studio/
    // puis remplacer "hrjavascript-mastery" par votre propre customer ID
    // angle: 01=3/4 avant  09=3/4 arrière  23=face  29=profil
    const IMG = 'https://cdn.imagin.studio/getImage?customer=hrjavascript-mastery&width=1200';
    const carImageMap = {
        // Citadines
        'Audi A3|Sportback S-Line':          `${IMG}&angle=23&make=Audi&modelFamily=a3&paintId=pspc0025`,
        'VW Polo':                           `${IMG}&angle=01&make=Volkswagen&modelFamily=polo&paintId=pspc0001`,
        'Citroën C3':                        `${IMG}&angle=23&make=Citroen&modelFamily=c3&paintId=pspc0055`,
        'Fiat 500':                          `${IMG}&angle=23&make=Fiat&modelFamily=500&paintId=pspc0055`,
        'Peugeot 208':                       `${IMG}&angle=23&make=Peugeot&modelFamily=208&paintId=pspc0070`,
        'Renault Clio':                      `${IMG}&angle=01&make=Renault&modelFamily=clio&paintId=pspc0055`,
        'Suzuki Swift':                      `${IMG}&angle=23&make=Suzuki&modelFamily=swift&paintId=pspc0070`,
        'Mini Cooper SE':                    `${IMG}&angle=23&make=Mini&modelFamily=cooper&paintId=pspc0055`,
        // SUVs
        'Peugeot 3008':                      `${IMG}&angle=01&make=Peugeot&modelFamily=3008&paintId=pspc0025`,
        'Renault Austral':                   `${IMG}&angle=23&make=Renault&modelFamily=austral&paintId=pspc0070`,
        'Toyota Yaris Cross':                `${IMG}&angle=01&make=Toyota&modelFamily=yaris+cross&paintId=pspc0055`,
        'Dacia Duster':                      `${IMG}&angle=01&make=Dacia&modelFamily=duster&paintId=pspc0070`,
        'Audi Q3':                           `${IMG}&angle=01&make=Audi&modelFamily=q3&paintId=pspc0085`,
        'Ford Puma':                         `${IMG}&angle=23&make=Ford&modelFamily=puma&paintId=pspc0070`,
        'Hyundai Tucson':                    `${IMG}&angle=01&make=Hyundai&modelFamily=tucson&paintId=pspc0025`,
        'Kia Sportage':                      `${IMG}&angle=09&make=Kia&modelFamily=sportage&paintId=pspc0085`,
        'Nissan Qashqai':                    `${IMG}&angle=01&make=Nissan&modelFamily=qashqai&paintId=pspc0040`,
        'Skoda Octavia':                     `${IMG}&angle=01&make=Skoda&modelFamily=octavia&paintId=pspc0025`,
        'Cupra Formentor':                   `${IMG}&angle=09&make=Cupra&modelFamily=formentor&paintId=pspc0025`,
        'Mazda CX-5':                        `${IMG}&angle=01&make=Mazda&modelFamily=cx-5&paintId=pspc0070`,
        'Range Rover Evoque':                `${IMG}&angle=01&make=Land+Rover&modelFamily=range+rover+evoque&paintId=pspc0025`,
        'BMW X1':                            `${IMG}&angle=01&make=BMW&modelFamily=x1&paintId=pspc0001`,
        'Volkswagen Tiguan':                 `${IMG}&angle=01&make=Volkswagen&modelFamily=tiguan&paintId=pspc0085`,
        // Berlines
        'Mercedes Classe A|AMG Line':        `${IMG}&angle=23&make=Mercedes-Benz&modelFamily=a-class&paintId=pspc0001`,
        'Mercedes Classe A|200d AMG Line':   `${IMG}&angle=23&make=Mercedes-Benz&modelFamily=a-class&paintId=pspc0025`,
        'BMW Série 1':                       `${IMG}&angle=01&make=BMW&modelFamily=1-series&paintId=pspc0040`,
        'Volkswagen Golf 8':                 `${IMG}&angle=23&make=Volkswagen&modelFamily=golf&paintId=pspc0085`,
        'Toyota Corolla':                    `${IMG}&angle=23&make=Toyota&modelFamily=corolla&paintId=pspc0025`,
        'Opel Astra':                        `${IMG}&angle=23&make=Opel&modelFamily=astra&paintId=pspc0070`,
        'Honda Civic':                       `${IMG}&angle=29&make=Honda&modelFamily=civic&paintId=pspc0025`,
        'Audi A3 Sportback|S Line 35 TFSI': `${IMG}&angle=09&make=Audi&modelFamily=a3&paintId=pspc0025`,
        // Sportives
        'BMW M4':                            `${IMG}&angle=09&make=BMW&modelFamily=m4&paintId=pspc0025`,
        'Mercedes GLA':                      `${IMG}&angle=23&make=Mercedes-Benz&modelFamily=gla&paintId=pspc0025`,
        'Porsche Macan':                     `${IMG}&angle=09&make=Porsche&modelFamily=macan&paintId=pspc0025`,
        // Électriques
        'Tesla Model Y':                     `${IMG}&angle=29&make=Tesla&modelFamily=model+y&paintId=pspc0001`,
        'Citroën ë-C4':                      `${IMG}&angle=29&make=Citroen&modelFamily=c4&paintId=pspc0001`,
        'Volvo XC40':                        `${IMG}&angle=23&make=Volvo&modelFamily=xc40&paintId=pspc0001`,
        'Ford Mustang Mach-E':               `${IMG}&angle=29&make=Ford&modelFamily=mustang+mach-e&paintId=pspc0070`,
        'Fiat 500e':                         `${IMG}&angle=29&make=Fiat&modelFamily=500e&paintId=pspc0055`,
        'MG 4':                              `${IMG}&angle=23&make=MG&modelFamily=4&paintId=pspc0055`,
    };

    // === Appliquer les images + préparer les boutons ===
    document.querySelectorAll('.car-card').forEach(card => {
        const model = card.querySelector('.car-model')?.textContent.trim();
        const sub   = card.querySelector('.car-sub')?.textContent.trim();
        if (!model) return;

        const imageUrl = carImageMap[model + '|' + sub] || carImageMap[model];
        if (imageUrl) {
            const img = card.querySelector('.car-image-wrapper img');
            if (img) { img.src = imageUrl; img.alt = model; }
        }

        const existingBtn = card.querySelector('.add-to-cart-btn[onclick]');
        if (existingBtn) {
            existingBtn.removeAttribute('onclick');
            existingBtn.addEventListener('click', () => addToCartFromCard(card));
        }
    });

    // === Ajouter boutons manquants ===
    document.querySelectorAll('.car-card').forEach(card => {
        if (card.querySelector('.add-to-cart-btn')) return;
        const btn = document.createElement('button');
        btn.className = 'add-to-cart-btn';
        btn.innerHTML = '<i class="fa-solid fa-cart-plus"></i> Ajouter';
        btn.addEventListener('click', () => addToCartFromCard(card));

        const priceRow = card.querySelector('.car-price-row');
        if (priceRow) {
            const detailsLink = priceRow.querySelector('.btn-card');
            if (detailsLink) {
                let actions = priceRow.querySelector('.card-actions');
                if (!actions) {
                    actions = document.createElement('div');
                    actions.className = 'card-actions';
                    priceRow.appendChild(actions);
                    actions.appendChild(detailsLink);
                }
                actions.appendChild(btn);
            } else {
                priceRow.appendChild(btn);
            }
        }
    });

    function addToCartFromCard(card) {
        const model = card.querySelector('.car-model')?.textContent.trim() || '';
        const sub = card.querySelector('.car-sub')?.textContent.trim() || '';
        const priceText = card.querySelector('.price')?.textContent.trim() || '0';
        const currentImg = card.querySelector('.car-image-wrapper img')?.src || '';
        const specs = card.querySelectorAll('.spec-item');
        addToCart({
            id: model.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-001',
            name: model, model: sub,
            price: parseInt(priceText.replace(/[^0-9]/g, ''), 10),
            image: currentImg,
            year: specs[0]?.textContent.trim() || '',
            fuel: specs[1]?.textContent.trim() || '',
            power: specs[2]?.textContent.trim() || '',
            transmission: specs[3]?.textContent.trim() || ''
        });
    }

    // === Catégorisation automatique ===
    function getCategory(modelName, subTitle) {
        const lower = (modelName + ' ' + subTitle).toLowerCase();
        if (lower.includes('électrique') || lower.includes('electrique') || lower.includes('model y') || lower.includes('model 3') ||
            lower.includes('500e') || lower.includes('ë-c4') || lower.includes('e-c4') || lower.includes('cooper se') ||
            lower.includes('mach-e') || lower.includes('mg 4') || lower.includes('recharge')) return 'electrique';
        if (lower.includes('suv') || lower.includes('cross') || lower.includes('3008') || lower.includes('austral') ||
            lower.includes('range') || lower.includes('macan') || lower.includes('tiguan') ||
            lower.includes('qashqai') || lower.includes('tucson') || lower.includes('sportage') ||
            lower.includes('xc') || lower.includes('q3') || lower.includes('x1') || lower.includes('gla') ||
            lower.includes('duster') || lower.includes('puma') || lower.includes('cx-5') || lower.includes('formentor')) return 'suv';
        if (lower.includes('sport') || lower.includes('m4') || lower.includes('mustang') || lower.includes('amg') ||
            lower.includes('gti') || lower.includes('cupra')) return 'sportive';
        if (lower.includes('polo') || lower.includes('c3') || lower.includes('500') || lower.includes('clio') ||
            lower.includes('yaris') || lower.includes('208') || lower.includes('swift') || lower.includes('mini')) return 'citadine';
        return 'berline';
    }

    // === Filtres ===
    applyBtn.addEventListener('click', applyFilters);
    document.querySelectorAll('.filter-category, .filter-brand, .filter-price').forEach(cb => {
        cb.addEventListener('change', applyFilters);
    });

    function applyFilters() {
        const selectedCategories = Array.from(document.querySelectorAll('.filter-category:checked')).map(cb => cb.value);
        const selectedBrands = Array.from(document.querySelectorAll('.filter-brand:checked')).map(cb => cb.value);
        const selectedPrices = Array.from(document.querySelectorAll('.filter-price:checked')).map(cb => cb.value);

        const anyFilter = selectedCategories.length > 0 || selectedBrands.length > 0 || selectedPrices.length > 0;
        applyBtn.textContent = anyFilter ? 'Réinitialiser les filtres' : 'Appliquer les filtres';
        applyBtn.onclick = anyFilter ? resetFilters : null;

        let visibleCount = 0;
        document.querySelectorAll('.car-card').forEach(card => {
            const model = card.querySelector('.car-model')?.textContent.trim();
            if (!model) return;
            const sub = card.querySelector('.car-sub')?.textContent.trim() || '';
            const price = parseInt(card.querySelector('.price')?.textContent.trim().replace(/[^0-9]/g, '') || '0', 10);

            const categoryMatch = selectedCategories.length === 0 || selectedCategories.includes(getCategory(model, sub));

            let brandMatch = selectedBrands.length === 0;
            if (!brandMatch) {
                const modelLower = model.toLowerCase();
                const brandAliases = { 'volkswagen': ['volkswagen', 'vw '], 'citroën': ['citroën', 'citroen'], 'mercedes': ['mercedes'], 'mini': ['mini cooper', 'mini '] };
                for (const brand of selectedBrands) {
                    const aliases = brandAliases[brand] || [brand];
                    if (aliases.some(a => modelLower.includes(a))) { brandMatch = true; break; }
                }
            }

            let priceMatch = selectedPrices.length === 0;
            if (!priceMatch) {
                for (const range of selectedPrices) {
                    if (range === 'low' && price < 20000) priceMatch = true;
                    if (range === 'mid' && price >= 20000 && price <= 40000) priceMatch = true;
                    if (range === 'high' && price > 40000) priceMatch = true;
                }
            }

            card.style.display = (categoryMatch && brandMatch && priceMatch) ? '' : 'none';
            if (categoryMatch && brandMatch && priceMatch) visibleCount++;
        });

        let noResult = document.getElementById('no-results-msg');
        if (visibleCount === 0) {
            if (!noResult) {
                noResult = document.createElement('div');
                noResult.id = 'no-results-msg';
                noResult.style.cssText = 'text-align:center; padding:60px 20px; grid-column:1/-1; color:#999;';
                noResult.innerHTML = '<i class="fa-solid fa-car-burst" style="font-size:3rem; margin-bottom:15px; display:block;"></i><h3 style="font-family:Playfair Display,serif; color:#333;">Aucun véhicule trouvé</h3><p>Essayez de modifier vos critères de recherche</p>';
                document.querySelector('.car-grid').appendChild(noResult);
            }
            noResult.style.display = 'block';
        } else if (noResult) {
            noResult.style.display = 'none';
        }
    }

    function resetFilters() {
        document.querySelectorAll('.filter-category, .filter-brand, .filter-price').forEach(cb => cb.checked = false);
        applyFilters();
    }

    // === Modale ===
    const modal = document.getElementById('carModal');
    if (!modal) return;
    const closeBtn = document.querySelector('.close-modal');
    const modalImage = document.getElementById('modalImage');
    const modalTitle = document.getElementById('modalTitle');
    const modalSubtitle = document.getElementById('modalSubtitle');
    const modalYear = document.getElementById('modalYear');
    const modalFuel = document.getElementById('modalFuel');
    const modalPower = document.getElementById('modalPower');
    const modalTransmission = document.getElementById('modalTransmission');
    const modalPrice = document.getElementById('modalPrice');
    const modalBtn = document.getElementById('modalAddToCartBtn');

    closeBtn.onclick = () => { modal.classList.remove('show'); setTimeout(() => modal.style.display = 'none', 300); };
    window.addEventListener('click', (e) => { if (e.target === modal) { modal.classList.remove('show'); setTimeout(() => modal.style.display = 'none', 300); } });

    document.addEventListener('click', function(e) {
        if (e.target.closest('.btn-card')) {
            e.preventDefault();
            openModal(e.target.closest('.car-card'));
        }
    });

    function openModal(card) {
        const title = card.querySelector('.car-model').textContent;
        const subtitle = card.querySelector('.car-sub').textContent;
        const imageSrc = card.querySelector('img').src;
        const price = card.querySelector('.price').textContent;
        const specs = card.querySelectorAll('.spec-item');

        modalTitle.textContent = title;
        modalSubtitle.textContent = subtitle;
        modalImage.src = imageSrc;
        modalPrice.textContent = price;
        modalYear.textContent = specs[0]?.textContent.trim() || '-';
        modalFuel.textContent = specs[1]?.textContent.trim() || '-';
        modalPower.textContent = specs[2]?.textContent.trim() || '-';
        modalTransmission.textContent = specs[3]?.textContent.trim() || '-';

        const cleanPrice = parseInt(price.replace(/[^0-9]/g, ''));
        const checkboxes = modal.querySelectorAll('.option-checkbox');
        const optionsTotalEl = document.getElementById('modalOptionsTotal');

        checkboxes.forEach(cb => cb.checked = false);
        if (optionsTotalEl) optionsTotalEl.textContent = '';

        function updateOptionsTotal() {
            let optionsSum = 0;
            checkboxes.forEach(cb => { if (cb.checked) optionsSum += parseInt(cb.dataset.price); });
            modalPrice.textContent = new Intl.NumberFormat('fr-FR').format(cleanPrice + optionsSum) + ' €';
            if (optionsTotalEl) {
                optionsTotalEl.textContent = optionsSum > 0 ? 'dont ' + new Intl.NumberFormat('fr-FR').format(optionsSum) + ' € d\'options' : '';
            }
        }

        checkboxes.forEach(cb => {
            const newCb = cb.cloneNode(true);
            cb.parentNode.replaceChild(newCb, cb);
            newCb.addEventListener('change', updateOptionsTotal);
        });

        modalBtn.onclick = () => {
            const selectedOptions = [];
            modal.querySelectorAll('.option-checkbox:checked').forEach(cb => {
                selectedOptions.push({ name: cb.dataset.option, price: parseInt(cb.dataset.price) });
            });
            const optionsTotal = selectedOptions.reduce((s, o) => s + o.price, 0);
            addToCart({
                id: title.toLowerCase().replace(/ /g, '-') + '-' + Math.floor(Math.random() * 1000),
                name: title, model: subtitle, price: cleanPrice + optionsTotal, basePrice: cleanPrice,
                options: selectedOptions, image: imageSrc,
                year: specs[0]?.textContent.trim() || '', fuel: specs[1]?.textContent.trim() || '',
                power: specs[2]?.textContent.trim() || '', transmission: specs[3]?.textContent.trim() || ''
            });
            modal.classList.remove('show');
            setTimeout(() => modal.style.display = 'none', 300);
        };

        modal.style.display = 'block';
        modal.offsetHeight;
        modal.classList.add('show');
    }
});
