import '../../Styles/Section2.css'

const leftIngredients = [
    { name: 'Pound Ground Beef', description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed, modi?' },
    { name: 'Fresh Bread', description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed, modi?' },
    { name: 'Cup Fine Dry Bread Crumbs', description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed, modi?' },
]

const rightIngredients = [
    { name: 'Large Egg', description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed, modi?' },
    { name: 'Teaspoon Salt', description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed, modi?' },
    { name: 'Fresh Bread', description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed, modi?' },
]

function Section3() {
    const renderIngredientList = (ingredients, side) => (
        <div className={`ingredient-list ingredient-list-${side} slide-left`}>
            {ingredients.map((ingredient) => (
                <article className='ingredient-note' key={ingredient.name}>
                    <h2 className='text-xl mb-2'>{ingredient.name}</h2>
                    <p className='text-gray-300 text-sm'>{ingredient.description}</p>
                </article>
            ))}
        </div>
    )

    return (
        <section className='ingredients-section bg-custom-blue w-full font-slabo'>
            <div className='ingredients-content text-white m-auto text-center'>
                <h1 className='text-4xl font-black pt-24 slide-left'>Burger Ingredients</h1>
                <h2 className='text-4xl font-extrabold p-2 slide-left'>A Better Flavor</h2>
                <p className='text-gray-300 text-md slide-left'>
                    Nec feugiat nisl pretium fusce id velit ut. At tempor commodo ullamcorper
                    <br />
                    Tincidunt dui ornare lectu amet.
                </p>

                <div className='ingredient-stage'>
                    {renderIngredientList(leftIngredients, 'left')}

                    <figure className='ingredient-figure slide-top'>
                        <img
                            src='/Section3 Images/63bbdce866c7036bc86d6895_Group 112.png'
                            className='ingredient-burger'
                            alt='Burger and fries'
                        />
                        <img
                            src='/Section3 Images/63bbdce866c703668b6d68e8_Group (1).png'
                            className='ingredient-decoration ingredient-chili'
                            alt=''
                        />
                        <img
                            src='/Section3 Images/63bbdce866c7036e2b6d6873_Shape_03.png'
                            className='ingredient-decoration ingredient-herb'
                            alt=''
                        />
                    </figure>

                    {renderIngredientList(rightIngredients, 'right')}
                </div>
            </div>
        </section>
    )
}

export default Section3
