import * as THREE from 'three'

/**
 * 創建人物精靈圖
 * @param {string} imagePath 圖片路徑
 * @returns {Promise<THREE.Sprite>} 人物精靈
 */
export async function createPersonSprite(imagePath = '/images/person.png') {
    return new Promise((resolve, reject) => {
        const textureLoader = new THREE.TextureLoader()

        textureLoader.load(
            imagePath,
            (texture) => {
                // 設置紋理參數以支持透明度
                texture.colorSpace = THREE.SRGBColorSpace

                const spriteMaterial = new THREE.SpriteMaterial({
                    map: texture,
                    transparent: true,
                    alphaTest: 0.1,
                })

                const sprite = new THREE.Sprite(spriteMaterial)

                // 根據圖片比例設置精靈大小
                const aspectRatio = texture.image.width / texture.image.height
                const height = 2.5
                sprite.scale.set(height * aspectRatio, height, 1)

                // 初始位置：在螢幕後方（隱藏）
                sprite.position.set(0, 0.5, -2)
                sprite.visible = false

                sprite.name = 'personSprite'

                resolve(sprite)
            },
            undefined,
            (error) => {
                console.error('Error loading person image:', error)
                reject(error)
            }
        )
    })
}
